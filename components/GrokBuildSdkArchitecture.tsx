import Link from "next/link";
import { PIPELINE_STAGES } from "@/lib/data";

const COBOL_REPO = "https://github.com/McKlayne/meridian-cobol-demo";
const COBOL_PR = "https://github.com/McKlayne/meridian-cobol-demo/pull/1";

export function GrokBuildSdkArchitecture() {
  return (
    <section
      id="grok-sdk-architecture"
      className="scroll-mt-20 border border-line rounded-lg bg-panel overflow-hidden"
      aria-labelledby="sdk-arch-title"
    >
      <div className="px-4 py-3 border-b border-line flex flex-wrap items-baseline gap-2">
        <h2 id="sdk-arch-title" className="text-sm font-bold tracking-wide">
          Architecture · Grok Build SDK
        </h2>
        <span className="badge badge-mock text-[9px]">synthetic Meridian · pitch diagram</span>
      </div>

      <div className="p-3 md:p-5 space-y-5">
        <p className="text-xs text-muted max-w-3xl leading-relaxed">
          How migration work is orchestrated for INTACC01: the{" "}
          <strong className="text-text font-semibold">Grok Build SDK</strong> coordinates cloud agents,
          projects, and tool access; the factory stages are the visible pipeline; humans own merge and
          CODEOWNERS gates.
        </p>

        <div className="overflow-x-auto pb-1">
          <div className="min-w-[min(100%,720px)] max-w-4xl mx-auto">
            <SdkDiagram />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-3 text-xs">
          <RoleCard
            badge="SDK"
            title="Grok Build SDK coordinates"
            ownerClass="owner-grok"
            items={[
              "Projects & multiplayer context for Meridian Core Deposits",
              "Cloud agent runs, task queue, and session-scoped state",
              "Tool/MCP access (repos, CI, PR APIs) — sample wiring in demo",
              "Maps factory stages to agent workflows; no agent merge",
            ]}
          />
          <RoleCard
            badge="Agents"
            title="Agents automate"
            ownerClass="owner-grok"
            items={[
              "Discover listings, copybooks, and batch dependencies",
              "Draft specs, run GnuCOBOL characterization, propose transforms",
              "Open PR #1 on meridian-cobol-demo with tests green locally",
              "Respond to review comments; re-run suites on each revision",
            ]}
          />
          <RoleCard
            badge="Human"
            title="Humans decide"
            ownerClass="owner-human"
            items={[
              "Approve scope, spec accuracy, and behavioral drift boundaries",
              "CODEOWNERS review — @McKlayne gate on INTACC01 (demo)",
              "Merge after approval; branch protection enforced",
              "GitHub Copilot may assist engineers; agents still stop at open PR",
            ]}
          />
        </div>

        <div className="rounded-md border border-accent/40 bg-panel-2 p-3 text-[11px] text-muted leading-relaxed">
          <span className="text-text font-semibold">This work item: </span>
          INTACC01 nightly savings interest inside{" "}
          <strong className="text-text">Meridian Core Deposits</strong>. Live sample repo{" "}
          <Link href={COBOL_REPO} className="text-accent-link hover:underline" target="_blank" rel="noopener noreferrer">
            meridian-cobol-demo
          </Link>
          , GnuCOBOL tests, agent-opened{" "}
          <Link href={COBOL_PR} className="text-accent-link hover:underline" target="_blank" rel="noopener noreferrer">
            PR #1
          </Link>{" "}
          (do not merge without human). All counts on this page remain sample/demo data.
        </div>
      </div>
    </section>
  );
}

function RoleCard({
  badge,
  title,
  ownerClass,
  items,
}: {
  badge: string;
  title: string;
  ownerClass: string;
  items: string[];
}) {
  return (
    <div className="rounded-md border border-line bg-bg p-3">
      <div className="flex items-center gap-2 mb-2">
        <span className={`owner ${ownerClass}`}>{badge}</span>
        <span className="font-bold text-text text-[11px] leading-snug">{title}</span>
      </div>
      <ul className="space-y-1.5 text-muted list-disc pl-4 marker:text-accent-link">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function SdkDiagram() {
  const stageLabels = PIPELINE_STAGES.map((s) => s.name);

  return (
    <svg
      viewBox="0 0 720 420"
      className="w-full h-auto text-text [&_text]:fill-current"
      role="img"
      aria-label="Grok Build SDK orchestration flowing into migration factory stages, human gates, and INTACC01 COBOL work item"
    >
      <defs>
        <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" className="fill-accent-link" />
        </marker>
        <linearGradient id="sdkGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3a2c4e" />
          <stop offset="100%" stopColor="#1d232d" />
        </linearGradient>
      </defs>

      {/* SDK layer */}
      <rect x="40" y="16" width="640" height="88" rx="8" fill="url(#sdkGrad)" stroke="#5b8fcd" strokeWidth="1.5" />
      <text x="360" y="44" textAnchor="middle" className="text-[13px] font-bold">
        Grok Build SDK
      </text>
      <text x="360" y="64" textAnchor="middle" className="text-muted text-[10px]">
        Orchestration · Projects · Cloud agents · Task queue · Tool / MCP · PR workflow
      </text>
      <text x="360" y="84" textAnchor="middle" className="text-warn text-[9px]">
        sample metrics · fictional Meridian
      </text>

      <line x1="360" y1="104" x2="360" y2="128" stroke="#5b8fcd" strokeWidth="1.5" markerEnd="url(#arrow)" />

      {/* Factory band */}
      <rect x="24" y="128" width="672" height="118" rx="8" fill="#161a21" stroke="#2a313d" strokeWidth="1.5" />
      <text x="48" y="150" className="text-[11px] font-bold">
        Migration Factory
      </text>
      <text x="48" y="166" className="text-muted text-[9px]">
        Stage mapping (INTACC01 active at Human approve)
      </text>

      {stageLabels.map((label, i) => {
        const x = 48 + i * 92;
        const active = label === "Human approves";
        return (
          <g key={label}>
            <rect
              x={x}
              y={178}
              width={82}
              height={52}
              rx="4"
              fill={active ? "rgba(224,168,58,0.12)" : "#1d232d"}
              stroke={active ? "#e0a83a" : "#2a313d"}
              strokeWidth={active ? 1.5 : 1}
            />
            <text x={x + 41} y={200} textAnchor="middle" className="text-[8px] font-semibold">
              {label}
            </text>
            {i < stageLabels.length - 1 ? (
              <text x={x + 88} y={206} className="text-muted text-[10px]">
                →
              </text>
            ) : null}
          </g>
        );
      })}

      <line x1="200" y1="246" x2="200" y2="278" stroke="#5b8fcd" strokeWidth="1.5" markerEnd="url(#arrow)" />
      <line x1="520" y1="246" x2="520" y2="278" stroke="#e0a83a" strokeWidth="1.5" markerEnd="url(#arrow)" />

      {/* Agent lane */}
      <rect x="40" y="278" width="280" height="72" rx="8" fill="#1d232d" stroke="#a98be0" strokeWidth="1" strokeDasharray="4 2" />
      <text x="56" y="302" className="text-[#a98be0] text-[10px] font-bold">
        Agent automation lane
      </text>
      <text x="56" y="320" className="text-muted text-[9px]">
        Spec · characterize · transform · open PR
      </text>
      <text x="56" y="336" className="text-muted text-[9px]">
        GnuCOBOL tests · no self-merge
      </text>

      {/* Human gate */}
      <rect x="400" y="278" width="280" height="72" rx="8" fill="rgba(67,53,26,0.35)" stroke="#e0a83a" strokeWidth="1.5" />
      <text x="416" y="302" className="text-warn text-[10px] font-bold">
        Human gates
      </text>
      <text x="416" y="320" className="text-muted text-[9px]">
        CODEOWNERS · @McKlayne approval
      </text>
      <text x="416" y="336" className="text-muted text-[9px]">
        Merge click · branch protection
      </text>

      <line x1="360" y1="350" x2="360" y2="374" stroke="#5b8fcd" strokeWidth="1.5" markerEnd="url(#arrow)" />

      {/* Work item */}
      <rect x="120" y="374" width="480" height="40" rx="8" fill="#0e1014" stroke="#3fb97c" strokeWidth="1.5" />
      <text x="360" y="394" textAnchor="middle" className="text-[10px] font-semibold">
        INTACC01 → meridian-cobol-demo · GnuCOBOL · PR #1 open
      </text>
      <text x="360" y="408" textAnchor="middle" className="text-muted text-[8px]">
        live teaching links · fictional Meridian Financial Group
      </text>
    </svg>
  );
}