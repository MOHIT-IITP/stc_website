import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/connectdb";
import {
  getUniqueTeamMembers,
  isQuestionPending,
  normalizeTechHuntAnswer,
  normalizeTechHuntAnswers,
} from "@/lib/techHunt";
import XenithTeam from "@/schema/XenithTeam";
import XenithRoute from "@/schema/XenithRoute";
import XenithVerification from "@/schema/XenithVerification";
import XenithEventSettings from "@/schema/XenithEventSettings";

type SubmitAnswerBody = {
  route?: string;
  email?: string;
  answer?: string;
};

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

function normalizeRoute(route: string) {
  return route.trim().toLowerCase();
}

async function getMembersStatus(team: any, level: number) {
  const verifications = await XenithVerification.find({
    teamId: team._id,
    level: Number(level),
    isValid: true,
  }).lean();

  const verifiedEmails = verifications.map((verification: any) =>
    String(verification.memberEmail || "")
      .toLowerCase()
      .trim(),
  );

  return getUniqueTeamMembers<{ name: string; email: string }>(
    team.members,
  ).map((member) => {
    const memberEmail = String(member.email || "")
      .toLowerCase()
      .trim();
    return {
      name: member.name,
      email: member.email,
      verified: verifiedEmails.includes(memberEmail),
    };
  });
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = (await request.json()) as SubmitAnswerBody;
    const route = body.route ? normalizeRoute(body.route) : "";
    const email = body.email ? normalizeEmail(body.email) : "";
    const answer = body.answer ? body.answer.trim() : "";

    if (!route || !email || !answer) {
      return NextResponse.json(
        {
          success: false,
          status: "error",
          message: "Route, email, and answer are required.",
        },
        { status: 400 },
      );
    }

    let settings = await XenithEventSettings.findOne();
    if (!settings) {
      settings = await XenithEventSettings.create({
        techHuntActive: false,
        cooldownDuration: 60,
        maxAttemptsPerMinute: 10,
        event: "xenith",
      });
    }

    if (!settings.techHuntActive) {
      return NextResponse.json(
        {
          success: false,
          status: "event_inactive",
          message: "The hunt is not active right now.",
        },
        { status: 403 },
      );
    }

    const team = await XenithTeam.findOne({
      $or: [{ leaderEmail: email }, { "members.email": email }],
    }).populate({ path: "routeId", model: XenithRoute });

    if (!team) {
      return NextResponse.json(
        {
          success: false,
          status: "error",
          message: "No registered team found for this email.",
        },
        { status: 404 },
      );
    }

    if (team.status === "disqualified") {
      return NextResponse.json(
        {
          success: false,
          status: "error",
          message: "This team has been disqualified.",
        },
        { status: 403 },
      );
    }

    const routeDoc = team.routeId as unknown as {
      levels: Array<{
        level: number;
        route: string;
        clue: string;
        question?: string;
        answer?: string;
      }>;
      totalLevels: number;
    };

    const currentLevel = team.currentLevel || 1;
    const currentCheckpoint = routeDoc.levels.find(
      (level) => level.level === currentLevel,
    );

    const uniqueMembers = getUniqueTeamMembers<{ name: string; email: string }>(
      team.members,
    );
    const totalMembers = uniqueMembers.length;

    if (!currentCheckpoint) {
      if (team.completed) {
        return NextResponse.json({
          success: true,
          status: "completed",
          message: "Treasure hunt completed.",
          teamName: team.teamName,
          currentLevel: team.currentLevel,
          totalLevels: routeDoc.totalLevels,
          verifiedCount: totalMembers,
          totalMembers,
          members: uniqueMembers.map((member) => ({
            name: member.name,
            email: member.email,
            verified: true,
          })),
          nextClue: "Report to the organizers.",
          clue: "Report to the organizers.",
          completedAt: team.completedAt,
        });
      }

      return NextResponse.json(
        {
          success: false,
          status: "error",
          message: "No active challenge is available for this team.",
        },
        { status: 400 },
      );
    }

    if (normalizeRoute(route) !== normalizeRoute(currentCheckpoint.route)) {
      return NextResponse.json(
        {
          success: false,
          status: "wrong_route",
          message: "This answer is for the current checkpoint only.",
        },
        { status: 400 },
      );
    }

    const member = team.members.find(
      (teamMember: { email: string }) =>
        teamMember.email.toLowerCase() === email,
    );
    if (!member) {
      return NextResponse.json(
        {
          success: false,
          status: "error",
          message: "This email is not registered in the team.",
        },
        { status: 404 },
      );
    }

    if (
      !isQuestionPending(team, currentLevel) ||
      String(team.questionUnlockedFor || "")
        .toLowerCase()
        .trim() !== email
    ) {
      return NextResponse.json(
        {
          success: false,
          status: "error",
          message: "Question is not unlocked for this member.",
        },
        { status: 403 },
      );
    }

    const verifiedCount = await XenithVerification.countDocuments({
      teamId: team._id,
      level: currentLevel,
      isValid: true,
    });

    if (verifiedCount < totalMembers) {
      return NextResponse.json(
        {
          success: false,
          status: "not_all_verified",
          message: "All team members must verify before answering.",
        },
        { status: 400 },
      );
    }

    const expectedAnswers = normalizeTechHuntAnswers(currentCheckpoint.answer);
    const submittedAnswer = normalizeTechHuntAnswer(answer);

    if (!submittedAnswer || !expectedAnswers.includes(submittedAnswer)) {
      return NextResponse.json({
        success: false,
        status: "incorrect_answer",
        message: "Incorrect answer. Try again.",
      });
    }

    const nextLevel = currentLevel + 1;
    const nextCheckpoint = routeDoc.levels.find(
      (level) => level.level === nextLevel,
    );

    team.questionLevel = null;
    team.questionUnlockedFor = null;
    team.questionUnlockedAt = null;

    if (currentLevel >= routeDoc.totalLevels) {
      team.status = "completed";
      team.completed = true;
      team.completedAt = team.completedAt || new Date();
      team.currentLevel = currentLevel + 1;
      await team.save();

      try {
        const mod = await import("@/lib/techHuntRealtime");
        await mod.broadcastTechHuntEvent("level_completed", {
          teamId: team._id.toString(),
          teamName: team.teamName,
          routeCode: team.routeCode,
          level: currentLevel,
          completed: true,
          nextClue: "Report to the organizers.",
        });
      } catch (e) {
        // realtime disabled — ignore
      }

      return NextResponse.json({
        success: true,
        levelCompleted: true,
        status: "completed",
        message: "Treasure hunt completed.",
        teamName: team.teamName,
        currentLevel: team.currentLevel,
        totalLevels: routeDoc.totalLevels,
        verifiedCount,
        totalMembers,
        members: uniqueMembers.map((member) => ({
          name: member.name,
          email: member.email,
          verified: true,
        })),
        nextClue: "Report to the organizers.",
        clue: "Report to the organizers.",
        completedAt: team.completedAt,
      });
    }

    team.currentLevel = nextLevel;
    team.status = "active";
    await team.save();

    try {
      const mod = await import("@/lib/techHuntRealtime");
      await mod.broadcastTechHuntEvent("level_completed", {
        teamId: team._id.toString(),
        teamName: team.teamName,
        routeCode: team.routeCode,
        level: currentLevel,
        nextLevel,
        completed: false,
        nextClue: nextCheckpoint?.clue || "",
      });
    } catch (e) {
      // realtime disabled — ignore
    }

    return NextResponse.json({
      success: true,
      levelCompleted: true,
      status: "level_completed",
      message: "Answer correct. Next clue unlocked.",
      teamName: team.teamName,
      currentLevel: team.currentLevel,
      totalLevels: routeDoc.totalLevels,
      verifiedCount,
      totalMembers,
      members: await getMembersStatus(team, currentLevel),
      nextClue: nextCheckpoint?.clue,
      clue: nextCheckpoint?.clue,
    });
  } catch (error) {
    console.error("Treasure Hunt answer submission failed:", error);
    return NextResponse.json(
      {
        success: false,
        status: "error",
        message: "Failed to submit answer.",
      },
      { status: 500 },
    );
  }
}
