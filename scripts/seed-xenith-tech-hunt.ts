import { config } from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import mongoose from "mongoose";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
config({ path: path.join(__dirname, "../.env") });

import connectDB from "../lib/connectdb";
import {
  XENITH_TECH_HUNT_SEED_DATA,
  XENITH_TECH_HUNT_QUESTIONS,
} from "../config/xenithTechHuntSeedData";
import EventSettings from "../schema/EventSettings";
import Team from "../schema/Team";
import Route from "../schema/TechHuntRoute";

type SeedQuestion = {
  question: string;
  answer: string | string[];
  imageUrl: string | null;
};

async function seedXenithTechHunt() {
  try {
    await connectDB();

    await Team.deleteMany({});
    await Route.deleteMany({});

    const routeDocs = await Route.create(
      XENITH_TECH_HUNT_SEED_DATA.map((entry) => ({
        routeCode: entry.route.routeCode,
        levels: entry.route.levels.map((level) => ({
          ...level,
          question:
            (XENITH_TECH_HUNT_QUESTIONS[level.questionIndex] as SeedQuestion)
              ?.question || "",
          answer:
            (XENITH_TECH_HUNT_QUESTIONS[level.questionIndex] as SeedQuestion)
              ?.answer || "",
          imageUrl:
            (XENITH_TECH_HUNT_QUESTIONS[level.questionIndex] as SeedQuestion)
              ?.imageUrl ?? null,
        })),
        totalLevels: entry.route.levels.length,
        event: "xenith",
      }))
    );

    const routeByCode = new Map(
      routeDocs.map((route) => [route.routeCode, route])
    );

    await Team.create(
      XENITH_TECH_HUNT_SEED_DATA.map((entry) => ({
        teamName: entry.teamName,
        leaderName: entry.leaderName,
        leaderEmail: entry.leaderEmail,
        members: entry.members,
        routeId: routeByCode.get(entry.route.routeCode)?._id,
        routeCode: entry.route.routeCode,
        currentLevel: 1,
        event: "xenith",
        status: "pending" as const,
        completed: false,
      }))
    );

    await EventSettings.findOneAndUpdate(
      { event: "xenith" },
      {
        $set: {
          event: "xenith",
          techHuntActive: true,
          cooldownDuration: 60,
          maxAttemptsPerMinute: 10,
        },
        $setOnInsert: {
          eventStartedAt: new Date(),
        },
      },
      {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true,
      }
    );

    console.log(
      `Seeded ${XENITH_TECH_HUNT_SEED_DATA.length} Xenith Treasure Hunt teams and routes.`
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
