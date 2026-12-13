import "server-only";

import connectDB from "@/lib/connectdb";
import XenithTeam from "@/schema/XenithTeam";
import XenithEventSettings from "@/schema/XenithEventSettings";
import XenithRoute from "@/schema/XenithRoute";
import XenithVerification from "@/schema/XenithVerification";
import ClientDashboard from "./ClientDashboard";

export const dynamic = "force-dynamic";

export default async function XenithTechHuntAdminPage() {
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

  const initialData = JSON.parse(
    JSON.stringify({ settings, teams, verifications, routes }),
  );

  return (
    <div className="container mx-auto p-6 max-w-[1600px]">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">
          Xenith Treasure Hunt Command Center
        </h1>
        <p className="text-muted-foreground mt-2">
          Monitor teams, manage event status, and analyze gameplay metrics.
        </p>
      </div>

      <ClientDashboard initialData={initialData} />
    </div>
  );
}
