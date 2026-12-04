import Link from "next/link";

type NavKey = "home" | "factory";

export function AppChrome({
  children,
  activeNav,
}: {
  children: React.ReactNode;
  activeNav: NavKey;
}) {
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
        <nav className="flex items-center gap-1 text-xs font-semibold order-last w-full md:order-none md:w-auto md:ml-4">
          <Link
            href="/"
            className={[
              "px-3 py-1.5 rounded-md border transition-colors",
              activeNav === "home"
                ? "border-accent-link bg-panel-2 text-text"
                : "border-transparent text-muted hover:text-text hover:border-line",
            ].join(" ")}
          >
            Home
          </Link>
          <Link
            href="/migrations/intacc01"
            className={[
              "px-3 py-1.5 rounded-md border transition-colors",
              activeNav === "factory"
                ? "border-accent-link bg-panel-2 text-text"
                : "border-transparent text-muted hover:text-text hover:border-line",
            ].join(" ")}
          >
            INTACC01 factory
          </Link>
        </nav>
        <div className="flex flex-wrap gap-2 md:ml-auto">
          <span className="badge badge-mock">
            All queue &amp; metrics: <b>sample data</b>
          </span>
          <span className="badge">Estate: COBOL core + VB6 tools</span>
        </div>
      </header>
      {children}
      <footer className="border-t border-line bg-panel px-4 py-3 text-[10px] text-muted text-center md:text-left">
        Grok Build Migration Factory — demonstration UI only. Meridian Financial Group is not a
        real company. Synthetic metrics are labeled; COBOL sample repo links are real for teaching
        purposes. Agents open pull requests; humans merge.
      </footer>
    </>
  );
}