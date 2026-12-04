import { AppChrome } from "@/components/AppChrome";
import { DemoUsageStrip } from "@/components/DemoUsageStrip";
import { KanbanBoard } from "@/components/KanbanBoard";

export default function Home() {
  return (
    <AppChrome activeNav="home">
      <main className="flex-1 p-4 md:p-5 max-w-[1440px] w-full mx-auto space-y-3">
        <h1 className="text-lg font-bold">Migration queue</h1>
        <DemoUsageStrip />
        <KanbanBoard />
      </main>
    </AppChrome>
  );
}