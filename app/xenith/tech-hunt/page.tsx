import type { Metadata } from "next";
import connectDB from "@/lib/connectdb";
import XenithRoute from "@/schema/XenithRoute";
import XenithTechHuntExperience from "@/app/xenith/tech-hunt/XenithTechHuntExperience";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Xenith Treasure Hunt | STC IIT Patna",
  description:
    "Mysterious mobile-first treasure hunt experience for participants scanning campus QR checkpoints.",
};

type PageProps = {
  searchParams?: Promise<{
    route?: string | string[];
  }>;
};

function RouteNotFound({ route }: { route: string }) {
  return (
    <main className="min-h-screen bg-[#0c0f29] text-slate-100 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Route Not Found</h1>
        <p className="text-lg text-slate-300 mb-8">
          The route{" "}
          <span className="font-semibold text-[#ba9efe]">{route}</span> is
          not defined in this event.
        </p>
        <a
          href="/xenith/tech-hunt"
          className="inline-block px-6 py-3 bg-[#ba9efe] text-[#060717] font-semibold rounded hover:bg-[#d4b3ff] transition"
        >
          Return to Landing
        </a>
      </div>
    </main>
  );
}

export default async function XenithTechHuntPage({ searchParams }: PageProps) {
  const resolvedSearchParams = await searchParams;
  const route = Array.isArray(resolvedSearchParams?.route)
    ? resolvedSearchParams?.route[0]
    : resolvedSearchParams?.route;

  // If route is provided, validate it exists in database
  if (route) {
    await connectDB();
    const routeExists = await XenithRoute.findOne({
      "levels.route": route.toLowerCase().trim(),
    });

    if (!routeExists) {
      return <RouteNotFound route={route} />;
    }
  }

  return <XenithTechHuntExperience route={route} />;
}
