import type { Metadata } from "next";
import connectDB from "@/lib/connectdb";
import XenithRoute from "@/schema/XenithRoute";
import TechHuntExperience from "@/app/tech-hunt/TechHuntExperience";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Xenith Treasure Hunt | STC IIT Patna",
  description:
    "A Minecraft-inspired, mobile-first treasure hunt across a frozen campus. Scan hidden QR checkpoints, verify with your team, and reach the Xenith portal.",
};

type PageProps = {
  searchParams?: Promise<{
    route?: string | string[];
  }>;
};

function RouteNotFound({ route }: { route: string }) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050a1c] text-[#e6f6ff]">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,rgba(127,227,255,0.22),transparent_45%),radial-gradient(circle_at_80%_20%,rgba(94,242,196,0.10),transparent_40%),linear-gradient(180deg,#050a1c_0%,#071129_55%,#03060f_100%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(127,227,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(127,227,255,0.045)_1px,transparent_1px)] [background-size:52px_52px]"
        aria-hidden
      />

      <div className="relative mx-4 w-full max-w-lg border-2 border-[#22385f] bg-[#081123]/95 p-8 text-center shadow-[inset_0_1px_0_rgba(185,244,255,0.10),inset_0_-3px_0_rgba(0,0,0,0.5),0_20px_50px_rgba(1,6,18,0.6)]">
        <span className="absolute -left-[3px] -top-[3px] h-2 w-2 bg-[#7fe3ff]/70" aria-hidden />
        <span className="absolute -right-[3px] -top-[3px] h-2 w-2 bg-[#7fe3ff]/70" aria-hidden />
        <span className="absolute -bottom-[3px] -left-[3px] h-2 w-2 bg-[#7fe3ff]/40" aria-hidden />
        <span className="absolute -bottom-[3px] -right-[3px] h-2 w-2 bg-[#7fe3ff]/40" aria-hidden />

        <p
          className="text-[9px] uppercase tracking-[0.3em] text-[#7fe3ff]"
          style={{ fontFamily: "var(--font-xenith-ui), ui-monospace, monospace" }}
        >
          Signal lost
        </p>

        <h1
          className="mt-4 text-2xl uppercase text-[#eaf9ff]"
          style={{ fontFamily: "var(--font-xenith-pixel), ui-monospace, monospace" }}
        >
          Route Not Found
        </h1>
        <p className="mt-4 text-sm leading-7 text-[#93aacb]">
          The route{" "}
          <span className="font-semibold text-[#9fe8ff]">&quot;{route}&quot;</span>{" "}
          is not defined in this event.
        </p>
        <a
          href="/tech-hunt"
          className="mt-8 inline-block rounded-[2px] border-2 border-[#1b3459] bg-[#3fa9d6] px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#03131f] shadow-[inset_0_2px_0_rgba(255,255,255,0.22),inset_0_-3px_0_rgba(0,0,0,0.35)] transition-colors hover:bg-[#63c8ef]"
          style={{ fontFamily: "var(--font-xenith-ui), ui-monospace, monospace" }}
        >
          Return to Landing
        </a>
      </div>
    </main>
  );
}

export default async function TechHuntPage({ searchParams }: PageProps) {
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

  return <TechHuntExperience route={route} />;
}
