import { LearningLoop } from "@/components/LearningLoop";
import { PipelineRail } from "@/components/PipelineRail";
import { ProjectsBanner } from "@/components/ProjectsBanner";
import { QueuePanel } from "@/components/QueuePanel";
import { WorkItemDetail } from "@/components/WorkItemDetail";

export default function Home() {
  return (
  <>
      <header className="border-b border-line bg-panel px-4 py-3 md:px-5 flex flex-wrap items-center gap-3">
        <div>
          <div className="text-base font-bold tracking-tight">
            Grok Build <span className="text-muted font-normal">Migration Factory</span>
          </div>
          <div className="text-[10px] text-muted tracking-wider uppercase">
            Meridian Financial Group · fictional demo
          </div>
        </div>
        <div className="flex flex-wrap gap-2 md:ml-auto">
          <span className="badge badge-mock">
            All queue &amp; metrics: <b>sample data</b>
          </span>
          <span className="badge">
            Estate: COBOL core + VB6 tools
          </span>
        </div>
      </header>

      <main className="flex-1 p-4 md:p-5 max-w-[1440px] w-full mx-auto space-y-4">
        <ProjectsBanner />
        <PipelineRail />
        <div className="grid lg:grid-cols-[1fr_320px] gap-4 items-start">
          <WorkItemDetail />
          <QueuePanel />
        </div>
        <LearningLoop />
      </main>

      <footer className="border-t border-line bg-panel px-4 py-3 text-[10px] text-muted text-center md:text-left">
        Grok Build Migration Factory — demonstration UI only. Meridian Financial Group is not a real
        company. Synthetic metrics are labeled; COBOL sample repo links are real for teaching purposes.
        Agents open pull requests; humans merge.
      </footer>
    </>
  );
}