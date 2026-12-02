import Link from "next/link";
import { StatusBanner } from "@/components/ui/StatusBanner";
import { siteConfig } from "@/config/site";
import { LEGAL_COPY as T, type LegalBlock, type LegalDoc } from "@/constants/legal/types";

// /terms, /privacy, /rules (no Figma frame: a plain reading page from the tokens).
// Column max 720, H1 + "Last updated" + draft notice, "On this page" links, then sections (H2, Body/M, lists).
export function LegalDocument({ doc }: { doc: LegalDoc }) {
  return (
    <article className="page-container flex max-w-[720px] flex-col gap-8 pt-6 pb-16 lg:pt-12 lg:pb-24">
      <header className="flex flex-col gap-3">
        <h1 className="type-h1 text-ink-strong">{doc.title}</h1>
        <p className="type-meta text-muted">{T.lastUpdated(siteConfig.legal.lastUpdated)}</p>
        {siteConfig.legal.draft && <StatusBanner tone="info" title={T.draft} />}
        <p className="type-body-m text-ink">{doc.intro}</p>
      </header>

      <nav aria-label={T.contents} className="flex flex-col gap-2 rounded-md bg-surface p-4">
        <p className="type-label-s text-ink-strong">{T.contents}</p>
        <ul className="flex flex-col gap-1.5">
          {doc.sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="type-body-s text-ink hover:underline">
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {doc.sections.map((s) => (
        <section key={s.id} id={s.id} className="flex scroll-mt-24 flex-col gap-3">
          <h2 className="type-h2 text-ink-strong">{s.title}</h2>
          {s.blocks.map((b, i) => (
            <Block key={i} block={b} />
          ))}
        </section>
      ))}
    </article>
  );
}

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === "string") return <p className="type-body-m text-ink">{block}</p>;
  if ("list" in block)
    return (
      <ul className="flex list-disc flex-col gap-1.5 pl-5 marker:text-muted">
        {block.list.map((item) => (
          <li key={item} className="type-body-m text-ink">
            {item}
          </li>
        ))}
      </ul>
    );
  return (
    <p className="flex flex-wrap gap-4">
      {block.links.map((l) => (
        <Link key={l.href} href={l.href} className="type-label-m text-ink-strong underline-offset-2 hover:underline">
          {l.label}
        </Link>
      ))}
    </p>
  );
}
