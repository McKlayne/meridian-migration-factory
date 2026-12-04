import { AppChrome } from "@/components/AppChrome";
import { KanbanBoard } from "@/components/KanbanBoard";
import { ProjectsBanner } from "@/components/ProjectsBanner";

export default function Home() {
  return (
    <AppChrome activeNav="home">
      <main className="flex-1 p-4 md:p-5 max-w-[1440px] w-full mx-auto space-y-4">
        <ProjectsBanner />
        <section className="rounded-lg border border-line bg-panel p-3 md:p-4">
          <div className="flex flex-wrap items-baseline gap-2 mb-1">
            <h1 className="text-lg font-bold">Migration board</h1>
            <span className="badge badge-mock text-[10px]">Kanban · sample queue only</span>
          </div>
          <p className="text-xs text-muted max-w-3xl">
            Drag work items across Queue → Discovery → Working → Complete. Open{" "}
            <strong className="text-text font-semibold">INTACC01</strong> in Working for the full
            seven-stage factory view linked to the COBOL demo repository.
          </p>
        </section>
        <KanbanBoard />
      </main>
    </AppChrome>
  );
}