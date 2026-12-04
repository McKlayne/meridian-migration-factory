import { AppChrome } from "@/components/AppChrome";
import { EstateMap } from "@/components/EstateMap";
import { KanbanBoard } from "@/components/KanbanBoard";
import { ProjectsBanner } from "@/components/ProjectsBanner";

export default function Home() {
  return (
    <AppChrome activeNav="home">
      <main className="flex-1 p-4 md:p-5 max-w-[1440px] w-full mx-auto space-y-4">
        <ProjectsBanner />
        <section className="rounded-lg border border-line bg-panel p-3 md:p-4">
          <div className="flex flex-wrap items-baseline gap-2 mb-1">
            <h1 className="text-lg font-bold">Application portfolio board</h1>
            <span className="badge badge-mock text-[10px]">CTO view · synthetic estate</span>
          </div>
          <p className="text-xs text-muted max-w-3xl leading-relaxed">
            Estate overview for Meridian Financial Group: migration factory throughput across the{" "}
            <strong className="text-text font-semibold">application portfolio</strong>, not sprint
            tasks or batch job names. Each card is one enterprise system. Open{" "}
            <strong className="text-text font-semibold">Meridian Core Deposits</strong> in Working for
            INTACC01 drill-down and the live COBOL sample factory.
          </p>
        </section>
        <EstateMap />
        <KanbanBoard />
      </main>
    </AppChrome>
  );
}