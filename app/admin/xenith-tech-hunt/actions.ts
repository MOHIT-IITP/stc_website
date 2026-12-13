"use server";

import connectDB from "@/lib/connectdb";
import XenithTeam from "@/schema/XenithTeam";
import XenithEventSettings from "@/schema/XenithEventSettings";
import XenithRoute from "@/schema/XenithRoute";
import XenithVerification from "@/schema/XenithVerification";
import { revalidatePath } from "next/cache";

export async function getDashboardData() {
  await connectDB();

  let settings = await XenithEventSettings.findOne();
  if (!settings) {
    settings = await XenithEventSettings.create({
      event: "xenith",
      techHuntActive: false,
      cooldownDuration: 60,
      maxAttemptsPerMinute: 10,
    });
  }

  const routes = await XenithRoute.find().lean();

  const teams = await XenithTeam.find()
    .populate({ path: "routeId", model: XenithRoute })
    .sort({ currentLevel: -1, completedAt: 1 })
    .lean();

  const verifications = await XenithVerification.find().lean();

  return JSON.parse(JSON.stringify({ settings, teams, verifications, routes }));
}

export async function toggleEventStatus(currentStatus: boolean) {
  await connectDB();
  const existing = await XenithEventSettings.findOne();
  const nextActive = !currentStatus;
  const update: Record<string, unknown> = {
    techHuntActive: nextActive,
  };
  if (nextActive && !existing?.eventStartedAt) {
    update.eventStartedAt = new Date();
  }

  const settings = await XenithEventSettings.findOneAndUpdate(
    {},
    {
      $set: update,
      $setOnInsert: {
        event: "xenith",
        cooldownDuration: 60,
        maxAttemptsPerMinute: 10,
      },
    },
    {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    },
  ).lean();

  revalidatePath("/admin/xenith-tech-hunt");
  revalidatePath("/tech-hunt");
  revalidatePath("/xenith/tech-hunt");
  return JSON.parse(JSON.stringify(settings));
}

export async function updateTeamStatus(teamId: string, status: string) {
  await connectDB();
  const team = await XenithTeam.findById(teamId).populate({
    path: "routeId",
    model: XenithRoute,
  });

  if (!team) {
    return;
  }

  const update: {
    status: string;
    completed: boolean;
    completedAt: Date | null;
    currentLevel?: number;
  } = {
    status,
    completed: status === "completed",
    completedAt: status === "completed" ? team.completedAt || new Date() : null,
  };

  if (status === "completed") {
    const routeDoc = team.routeId as unknown as { totalLevels?: number } | null;
    const totalLevels = routeDoc?.totalLevels ?? team.currentLevel;
    update.currentLevel = totalLevels ?? team.currentLevel;
  }

  await XenithTeam.findByIdAndUpdate(teamId, update);
  revalidatePath("/admin/xenith-tech-hunt");
}

export async function adjustTeamLevel(teamId: string, levelDelta: number) {
  await connectDB();
  const team = await XenithTeam.findById(teamId).populate({
    path: "routeId",
    model: XenithRoute,
  });

  if (team) {
    const routeDoc = team.routeId as unknown as { totalLevels?: number } | null;
    const maxLevel = routeDoc?.totalLevels ?? 8;
    const nextLevel = Math.min(
      maxLevel,
      Math.max(1, team.currentLevel + levelDelta),
    );

    team.currentLevel = nextLevel;

    if (nextLevel >= maxLevel) {
      team.completed = true;
      team.status = "completed";
      team.completedAt = team.completedAt || new Date();
    } else {
      team.completed = false;
      team.completedAt = null;
      if (team.status === "completed") {
        team.status = "active";
      }
    }

    await team.save();
    revalidatePath("/admin/xenith-tech-hunt");
  }
}

export async function clearTeamCooldown(teamId: string) {
  await connectDB();
  await XenithTeam.findByIdAndUpdate(teamId, {
    cooldownUntil: null,
  });
  revalidatePath("/admin/xenith-tech-hunt");
}
