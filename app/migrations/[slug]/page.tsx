import { notFound } from "next/navigation";
import { AppChrome } from "@/components/AppChrome";
import { FactoryView } from "@/components/FactoryView";

const FACTORY_SLUGS = new Set(["intacc01"]);

export default async function MigrationDetailPage({
  params,
}: PageProps<"/migrations/[slug]">) {
  const { slug } = await params;
  if (!FACTORY_SLUGS.has(slug)) {
    notFound();
  }

  return (
    <AppChrome
      activeNav="factory"
      breadcrumb={[
        { label: "Portfolio", href: "/" },
        { label: "Meridian Core Deposits", href: "/" },
        { label: "INTACC01 factory" },
      ]}
    >
      <FactoryView />
    </AppChrome>
  );
}