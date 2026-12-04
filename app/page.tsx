import Link from "next/link";
import { AppChrome } from "@/components/AppChrome";
import { DemoUsageStrip } from "@/components/DemoUsageStrip";
import { KanbanBoard } from "@/components/KanbanBoard";

export default function Home() {
  return (
    <AppChrome activeNav="home">
      <main className="flex-1 p-4 md:p-5 max-w-[1440px] w-full mx-auto space-y-3">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h1 className="text-lg font-bold">Migration queue</h1>
          <Link
            href="/migrations/intacc01#grok-sdk-architecture"
            className="text-[10px] font-semibold text-accent-link hover:underline"
          >
            Grok Build SDK architecture →
          </Link>
        </div>
        <DemoUsageStrip />
        <KanbanBoard />
      </main>
    </AppChrome>
  );
}