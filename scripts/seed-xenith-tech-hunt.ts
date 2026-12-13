import { config } from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import mongoose from "mongoose";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
config({ path: path.join(__dirname, "../.env.local") });
config({ path: path.join(__dirname, "../.env") });

import connectDB from "../lib/connectdb";
import {
  TECH_HUNT_SEED_DATA,
  TECH_HUNT_QUESTIONS,
} from "../config/xenith.techdata";
import { getUniqueTeamMembers } from "../lib/techHunt";
import XenithEventSettings from "../schema/XenithEventSettings";
import XenithTeam from "../schema/XenithTeam";
import XenithRoute from "../schema/XenithRoute";
import XenithVerification from "../schema/XenithVerification";

type SeedQuestion = {
  id: number;
  question: string;
  answer: string | string[];
  imageUrl: string | null;
};

async function seedXenithTechHunt() {
  try {
    await connectDB();

    const questionById = new Map<number, SeedQuestion>(
      (TECH_HUNT_QUESTIONS as SeedQuestion[]).map((q) => [q.id, q]),
    );

    const routePayloads = TECH_HUNT_SEED_DATA.map((entry) => {
      const levels = entry.route.levels.map((level) => {
        const q =
          questionById.get(level.questionIndex) ??
          (TECH_HUNT_QUESTIONS[level.questionIndex - 1] as SeedQuestion | undefined);

        if (!q || !q.question || !level.clue) {
          throw new Error(
            `Invalid level payload for route ${entry.route.routeCode} level ${level.level} (questionIndex=${level.questionIndex})`,
          );
        }

        const answers = Array.isArray(q.answer) ? q.answer : [q.answer];
        if (!answers.length || answers.some((a) => !String(a).trim())) {
          throw new Error(
            `Missing answer for questionIndex=${level.questionIndex} in ${entry.route.routeCode}`,
          );
        }

        return {
          level: level.level,
          route: level.route,
          clue: level.clue,
          question: q.question,
          answer: answers,
          imageUrl: q.imageUrl ?? null,
        };
      });

      return {
        routeCode: entry.route.routeCode,
        levels,
        totalLevels: levels.length,
        event: "xenith" as const,
      };
    });

    // Clear only the dedicated Xenith collections; old collections remain untouched.
    await XenithVerification.deleteMany({});
    await XenithTeam.deleteMany({});
    await XenithRoute.deleteMany({});

    const routeDocs = await XenithRoute.create(routePayloads);
    const routeByCode = new Map(
      routeDocs.map((route) => [route.routeCode, route]),
    );

    const teamPayloads = TECH_HUNT_SEED_DATA.map((entry) => {
      const routeDoc = routeByCode.get(entry.route.routeCode.toUpperCase());
      if (!routeDoc) {
        throw new Error(`Missing created route for ${entry.route.routeCode}`);
      }

      const uniqueMembers = getUniqueTeamMembers(entry.members);
      if (uniqueMembers.length < 1) {
        throw new Error(`Team ${entry.teamName} has no valid members`);
      }

      return {
        teamName: entry.teamName,
        leaderName: entry.leaderName,
        leaderEmail: entry.leaderEmail,
        members: uniqueMembers,
        routeId: routeDoc._id,
        routeCode: routeDoc.routeCode,
        event: "xenith" as const,
        currentLevel: 1,
        status: "pending" as const,
        completed: false,
      };
    });

    await XenithTeam.create(teamPayloads);

    await XenithEventSettings.findOneAndUpdate(
      {},
      {
        $set: {
          event: "xenith",
          techHuntActive: false,
          cooldownDuration: 60,
          maxAttemptsPerMinute: 10,
        },
        $setOnInsert: {
          eventStartedAt: null,
        },
      },
      {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true,
      },
    );

    const [routeCount, teamCount, settingsCount] = await Promise.all([
      XenithRoute.countDocuments(),
      XenithTeam.countDocuments(),
      XenithEventSettings.countDocuments(),
    ]);

    console.log(
      `Seeded ${teamCount} Xenith teams, ${routeCount} Xenith routes, and ${settingsCount} Xenith settings doc(s) into dedicated collections.`,
    );
  } catch (error) {
    console.error("Xenith Treasure Hunt seed failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedXenithTechHunt().then(() => {
  if (!process.exitCode) {
    console.log("Xenith Treasure Hunt seed completed successfully");
  }
  process.exit(process.exitCode ?? 0);
});
