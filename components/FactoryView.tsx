import { GrokBuildSdkArchitecture } from "@/components/GrokBuildSdkArchitecture";
import { LearningLoop } from "@/components/LearningLoop";
import { PipelineRail } from "@/components/PipelineRail";
import { ProjectsBanner } from "@/components/ProjectsBanner";
import { QueuePanel } from "@/components/QueuePanel";
import { WorkItemDetail } from "@/components/WorkItemDetail";

export function FactoryView() {
  return (
    <main className="flex-1 p-4 md:p-5 max-w-[1440px] w-full mx-auto space-y-4">
      <ProjectsBanner />
      <PipelineRail />
      <GrokBuildSdkArchitecture />
      <div className="grid lg:grid-cols-[1fr_320px] gap-4 items-start">
        <WorkItemDetail />
        <QueuePanel />
      </div>
      <LearningLoop />
    </main>
  );
}