import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/connectdb";
import {
  getUniqueTeamMembers,
  isQuestionPending,
  isQuestionUnlockedForMember,
} from "@/lib/techHunt";
import XenithTeam from "@/schema/XenithTeam";
import XenithRoute from "@/schema/XenithRoute";
import XenithVerification from "@/schema/XenithVerification";
import XenithEventSettings from "@/schema/XenithEventSettings";

type VerifyBody = {
  route?: string;
  email?: string;
};

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

function normalizeRoute(route: string) {
  return route.trim().toLowerCase();
}

async function getMembersStatus(team: any, level: number) {
  // Fetch all valid verifications for this team and level
  const verifications = await XenithVerification.find({
    teamId: team._id,
    level: Number(level),
    isValid: true,
  }).lean();

  // Create a normalized list of verified emails
  const verifiedEmails = verifications.map((v: any) =>
    String(v.memberEmail || "")
      .toLowerCase()
      .trim(),
  );

  // Map unique team members to their status, ensuring we handle both doc and plain object formats
  return getUniqueTeamMembers<{ name: string; email: string }>(
    team.members,
  ).map((m) => {
    const mEmail = String(m.email || "")
      .toLowerCase()
      .trim();
    const isVerified = verifiedEmails.includes(mEmail);

    return {
      name: m.name,
      email: m.email,
      verified: isVerified,
    };
  });
}

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const route = normalizeRoute(
      request.nextUrl.searchParams.get("route") || "",
    );
    const email = normalizeEmail(
      request.nextUrl.searchParams.get("email") || "",
    );

    if (!route || !email) {
      return NextResponse.json(
        {
          success: false,
          status: "error",
          message: "Route and email are required.",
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
      return NextResponse.json({
        success: false,
        status: "event_inactive",
        message: "The hunt is not active right now.",
      });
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

    const routeDoc = team.routeId as unknown as {
      levels: Array<{
        level: number;
        route: string;
        clue: string;
        question?: string;
        answer?: string;
        imageUrl?: string | null;
      }>;
      totalLevels: number;
    };
    const currentLevel = team.currentLevel || 1;
    const currentCheckpoint = routeDoc.levels.find(
      (level) => level.level === currentLevel,
    );
    const currentRouteCheckpoint = routeDoc.levels.find(
      (level) => level.route === route,
    );
    const questionPending = isQuestionPending(team, currentLevel);
    const questionUnlockedForMember = isQuestionUnlockedForMember(
      team,
      currentLevel,
      email,
    );

    const uniqueMembers = getUniqueTeamMembers<{ name: string; email: string }>(
      team.members,
    );
    const totalMembers = uniqueMembers.length;

    if (!currentCheckpoint || team.completed) {
      return NextResponse.json({
        success: true,
        status: "completed",
        message: "Treasure hunt completed.",
        teamName: team.teamName,
        currentLevel,
        totalLevels: routeDoc.totalLevels,
        verifiedCount: totalMembers,
        totalMembers,
        members: uniqueMembers.map((m) => ({
          name: m.name,
          email: m.email,
          verified: true,
        })),
        clue: "Report to the organizers.",
        completedAt: team.completedAt,
      });
    }

    if (!currentRouteCheckpoint) {
      const verifiedCount = await XenithVerification.countDocuments({
        teamId: team._id,
        level: currentLevel,
        isValid: true,
      });
      const allMembersVerified = verifiedCount >= totalMembers;

      return NextResponse.json({
        success: true,
        status: allMembersVerified ? "wrong_route" : "not_all_verified",
        message: allMembersVerified
          ? "This QR is not part of your team route."
          : "Not all team members have verified on the current checkpoint. All members must verify before progression.",
        teamName: team.teamName,
        currentLevel,
        totalLevels: routeDoc.totalLevels,
        verifiedCount,
        totalMembers,
        members: await getMembersStatus(team, currentLevel),
      });
    }

    const requestedLevel = currentRouteCheckpoint.level;
    const verifiedCount = await XenithVerification.countDocuments({
      teamId: team._id,
      level: requestedLevel,
      isValid: true,
    });

    const memberAlreadyVerified = await XenithVerification.exists({
      teamId: team._id,
      memberEmail: email,
      level: requestedLevel,
      isValid: true,
    });

    if (requestedLevel < currentLevel) {
      const nextLevel = routeDoc.levels.find(
        (level) => level.level === requestedLevel + 1,
      );
      const levelWasCompleted = verifiedCount >= totalMembers;
      const questionVisible = isQuestionUnlockedForMember(
        team,
        currentLevel,
        email,
      );

      if (questionPending && questionVisible) {
        return NextResponse.json({
          success: true,
          status: "question_unlocked",
          message: "Question challenge unlocked.",
          teamName: team.teamName,
          currentLevel: requestedLevel,
          totalLevels: routeDoc.totalLevels,
          verifiedCount,
          totalMembers,
          members: await getMembersStatus(team, requestedLevel),
          questionUnlocked: true,
          question: currentCheckpoint?.question,
          imageUrl: currentCheckpoint?.imageUrl || null,
        });
      }

      if (memberAlreadyVerified) {
        return NextResponse.json({
          success: true,
          status: levelWasCompleted ? "level_completed" : "duplicate",
          message: levelWasCompleted
            ? "This checkpoint was already completed earlier."
            : "Your verification for this checkpoint was already recorded.",
          teamName: team.teamName,
          currentLevel: requestedLevel,
          totalLevels: routeDoc.totalLevels,
          verifiedCount,
          totalMembers,
          members: await getMembersStatus(team, requestedLevel),
          clue: levelWasCompleted ? nextLevel?.clue : undefined,
        });
      }

      return NextResponse.json({
        success: true,
        status: questionPending ? "waiting" : "waiting",
        message: questionPending
          ? "Waiting for the final teammate to solve the challenge."
          : "You have not verified this earlier checkpoint yet.",
        teamName: team.teamName,
        currentLevel: requestedLevel,
        totalLevels: routeDoc.totalLevels,
        verifiedCount,
        totalMembers,
        members: await getMembersStatus(team, requestedLevel),
      });
    }

    if (requestedLevel > currentLevel) {
      // Check if all team members have verified on current level
      const currentLevelVerifiedCount = await XenithVerification.countDocuments({
        teamId: team._id,
        level: currentLevel,
        isValid: true,
      });
      const allMembersVerified = currentLevelVerifiedCount >= totalMembers;

      return NextResponse.json({
        success: true,
        status: allMembersVerified ? "wrong_route" : "not_all_verified",
        message: allMembersVerified
          ? "This QR is for a future checkpoint."
          : "Not all team members have verified on the current checkpoint. All members must verify before progression.",
        teamName: team.teamName,
        currentLevel,
        totalLevels: routeDoc.totalLevels,
        verifiedCount: currentLevelVerifiedCount,
        totalMembers,
        members: await getMembersStatus(team, currentLevel),
      });
    }

    if (currentCheckpoint.route !== route) {
      return NextResponse.json({
        success: true,
        status: "wrong_route",
        message: "This QR is not your current checkpoint anymore.",
        teamName: team.teamName,
        currentLevel,
        totalLevels: routeDoc.totalLevels,
        verifiedCount,
        totalMembers,
        members: await getMembersStatus(team, requestedLevel),
      });
    }

    if (questionPending && questionUnlockedForMember) {
      return NextResponse.json({
        success: true,
        status: "question_unlocked",
        message: "Question challenge unlocked.",
        teamName: team.teamName,
        currentLevel,
        totalLevels: routeDoc.totalLevels,
        verifiedCount,
        totalMembers,
        members: await getMembersStatus(team, currentLevel),
        questionUnlocked: true,
        question: currentCheckpoint?.question,
        imageUrl: currentCheckpoint?.imageUrl || null,
      });
    }

    if (questionPending) {
      return NextResponse.json({
        success: true,
        status: "waiting",
        message: "Waiting for the final teammate to solve the challenge.",
        teamName: team.teamName,
        currentLevel,
        totalLevels: routeDoc.totalLevels,
        verifiedCount,
        totalMembers,
        members: await getMembersStatus(team, requestedLevel),
        questionUnlocked: false,
      });
    }

    if (verifiedCount < totalMembers) {
      return NextResponse.json({
        success: true,
        status: "waiting",
        message: memberAlreadyVerified
          ? "Verification recorded. Waiting for remaining teammates."
          : "Waiting for remaining teammates.",
        teamName: team.teamName,
        currentLevel,
        totalLevels: routeDoc.totalLevels,
        verifiedCount,
        totalMembers,
        members: await getMembersStatus(team, requestedLevel),
        questionUnlocked: false,
      });
    }

    return NextResponse.json({
      success: true,
      status: memberAlreadyVerified ? "duplicate" : "waiting",
      message: memberAlreadyVerified
        ? "Your verification is already recorded. Progress synced."
        : "Waiting for remaining teammates.",
      teamName: team.teamName,
      currentLevel,
      totalLevels: routeDoc.totalLevels,
      verifiedCount,
      totalMembers,
      members: await getMembersStatus(team, requestedLevel),
      questionUnlocked: false,
    });
  } catch (error) {
    console.error("Treasure Hunt progress sync failed:", error);
    return NextResponse.json(
      {
        success: false,
        status: "error",
        message: "Failed to sync checkpoint progress.",
      },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = (await request.json()) as VerifyBody;
    const route = body.route ? normalizeRoute(body.route) : "";
    const email = body.email ? normalizeEmail(body.email) : "";

    if (!route || !email) {
      return NextResponse.json(
        {
          success: false,
          status: "error",
          message: "Route and email are required.",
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

    const routeDoc = team.routeId as unknown as {
      levels: Array<{
        level: number;
        route: string;
        clue: string;
        question?: string;
        answer?: string;
        imageUrl?: string | null;
      }>;
      totalLevels: number;
    };
    const currentLevel = team.currentLevel || 1;
    const currentCheckpoint = routeDoc.levels.find(
      (level) => level.level === currentLevel,
    );
    const requestedCheckpoint = routeDoc.levels.find(
      (level) => level.route === route,
    );
    const questionPending = isQuestionPending(team, currentLevel);
    const questionUnlockedForMember = isQuestionUnlockedForMember(
      team,
      currentLevel,
      email,
    );

    const uniqueMembers = getUniqueTeamMembers<{ name: string; email: string }>(
      team.members,
    );
    const totalMembers = uniqueMembers.length;

    if (!currentCheckpoint) {
      team.completed = true;
      team.completedAt = team.completedAt || new Date();
      team.status = "completed";
      await team.save();

      return NextResponse.json({
        success: true,
        status: "completed",
        teamName: team.teamName,
        currentLevel: team.currentLevel,
        totalLevels: routeDoc.totalLevels,
        verifiedCount: totalMembers,
        totalMembers,
        members: uniqueMembers.map((m) => ({
          name: m.name,
          email: m.email,
          verified: true,
        })),
        clue: "Report to the organizers.",
        completedAt: team.completedAt,
        message: "Treasure hunt completed.",
      });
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

    if (
      team.cooldownUntil &&
      new Date(team.cooldownUntil).getTime() > Date.now()
    ) {
      return NextResponse.json(
        {
          success: false,
          status: "cooldown",
          message: "Cooldown active.",
          cooldownUntil: team.cooldownUntil,
          retryAfterSeconds: Math.ceil(
            (new Date(team.cooldownUntil).getTime() - Date.now()) / 1000,
          ),
        },
        { status: 429 },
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

    if (requestedCheckpoint && requestedCheckpoint.level < currentLevel) {
      const requestedLevel = requestedCheckpoint.level;
      const completedCount = await XenithVerification.countDocuments({
        teamId: team._id,
        level: requestedLevel,
        isValid: true,
      });
      const alreadyVerified = await XenithVerification.exists({
        teamId: team._id,
        memberEmail: email,
        level: requestedLevel,
        isValid: true,
      });
      const nextLevel = routeDoc.levels.find(
        (level) => level.level === requestedLevel + 1,
      );

      return NextResponse.json({
        success: true,
        status: alreadyVerified
          ? completedCount >= totalMembers
            ? "level_completed"
            : "duplicate"
          : "waiting",
        message: alreadyVerified
          ? completedCount >= totalMembers
            ? "This checkpoint was already completed earlier."
            : "This member has already verified this checkpoint."
          : "You have not verified this earlier checkpoint yet.",
        teamName: team.teamName,
        currentLevel: requestedLevel,
        totalLevels: routeDoc.totalLevels,
        verifiedCount: completedCount,
        totalMembers,
        members: await getMembersStatus(team, requestedLevel),
        clue: completedCount >= totalMembers ? nextLevel?.clue : undefined,
      });
    }

    if (!requestedCheckpoint || requestedCheckpoint.level > currentLevel) {
      // Check if all team members have verified on current level
      const currentLevelVerifiedCount = await XenithVerification.countDocuments({
        teamId: team._id,
        level: currentLevel,
        isValid: true,
      });
      const allMembersVerified = currentLevelVerifiedCount >= totalMembers;

      team.cooldownUntil = new Date(
        Date.now() + settings.cooldownDuration * 1000,
      );
      await team.save();

      if (!allMembersVerified) {
        return NextResponse.json(
          {
            success: false,
            status: "not_all_verified",
            message:
              "Not all team members have verified on the current checkpoint. All members must verify before progression.",
            verifiedCount: currentLevelVerifiedCount,
            totalMembers,
            members: await getMembersStatus(team, currentLevel),
            cooldownUntil: team.cooldownUntil,
            retryAfterSeconds: settings.cooldownDuration,
          },
          { status: 400 },
        );
      }

      return NextResponse.json(
        {
          success: false,
          status: "wrong_route",
          message: !requestedCheckpoint
            ? "This QR is not part of your team route."
            : "This QR is for a future checkpoint.",
          cooldownUntil: team.cooldownUntil,
          retryAfterSeconds: settings.cooldownDuration,
        },
        { status: 400 },
      );
    }

    if (currentCheckpoint.route !== route) {
      team.cooldownUntil = new Date(
        Date.now() + settings.cooldownDuration * 1000,
      );
      await team.save();

      return NextResponse.json(
        {
          success: false,
          status: "wrong_route",
          message: "Wrong path detected.",
          cooldownUntil: team.cooldownUntil,
          retryAfterSeconds: settings.cooldownDuration,
        },
        { status: 400 },
      );
    }

    const alreadyVerified = await XenithVerification.findOne({
      teamId: team._id,
      memberEmail: email,
      level: currentLevel,
      isValid: true,
    });

    if (alreadyVerified) {
      const verifiedCount = await XenithVerification.countDocuments({
        teamId: team._id,
        level: currentLevel,
        isValid: true,
      });

      if (questionPending) {
        return NextResponse.json({
          success: true,
          status: questionUnlockedForMember ? "question_unlocked" : "waiting",
          message: questionUnlockedForMember
            ? "Question challenge unlocked."
            : "Waiting for the final teammate to solve the challenge.",
          teamName: team.teamName,
          currentLevel,
          totalLevels: routeDoc.totalLevels,
          verifiedCount,
          totalMembers,
          members: await getMembersStatus(team, currentLevel),
          questionUnlocked: questionUnlockedForMember,
          question: questionUnlockedForMember
            ? currentCheckpoint?.question
            : undefined,
          imageUrl: questionUnlockedForMember
            ? currentCheckpoint?.imageUrl || null
            : undefined,
        });
      }

      return NextResponse.json({
        success: false,
        status: "duplicate",
        message: "This member has already verified this checkpoint.",
        teamName: team.teamName,
        currentLevel,
        totalLevels: routeDoc.totalLevels,
        verifiedCount,
        totalMembers,
        members: await getMembersStatus(team, currentLevel),
      });
    }

    await XenithVerification.create({
      teamId: team._id,
      routeId: team.routeId,
      memberEmail: email,
      scannedRoute: route,
      level: currentLevel,
      event: "xenith",
      isValid: true,
      verifiedAt: new Date(),
    });

    const verifiedCount = await XenithVerification.countDocuments({
      teamId: team._id,
      level: currentLevel,
      isValid: true,
    });

    if (verifiedCount < totalMembers) {
      return NextResponse.json({
        success: true,
        status: "waiting",
        message: "Waiting for remaining teammates.",
        teamName: team.teamName,
        currentLevel,
        totalLevels: routeDoc.totalLevels,
        verifiedCount,
        totalMembers,
        members: await getMembersStatus(team, currentLevel),
      });
    }

    team.questionLevel = currentLevel;
    team.questionUnlockedFor = email;
    team.questionUnlockedAt = new Date();
    team.status = "active";
    await team.save();

    try {
      const mod = await import("@/lib/techHuntRealtime");
      await mod.broadcastTechHuntEvent("question_unlocked", {
        teamId: team._id.toString(),
        teamName: team.teamName,
        routeCode: team.routeCode,
        level: currentLevel,
        question: currentCheckpoint?.question || "",
        imageUrl: currentCheckpoint?.imageUrl || null,
        unlockedFor: email,
      });
    } catch (e) {
      // realtime disabled — ignore
    }

    return NextResponse.json({
      success: true,
      status: "question_unlocked",
      message: "All members verified successfully. Question unlocked.",
      teamName: team.teamName,
      currentLevel,
      totalLevels: routeDoc.totalLevels,
      verifiedCount,
      totalMembers,
      members: await getMembersStatus(team, currentLevel),
      questionUnlocked: true,
      question: currentCheckpoint?.question,
      imageUrl: currentCheckpoint?.imageUrl || null,
    });
  } catch (error) {
    console.error("Treasure Hunt verification failed:", error);
    return NextResponse.json(
      {
        success: false,
        status: "error",
        message: "Failed to verify checkpoint.",
      },
      { status: 500 },
    );
  }
}
