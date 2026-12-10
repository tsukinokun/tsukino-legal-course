import type { CaseCardData } from "@/content/cases";

export function CaseCard({ c, serial }: { c: CaseCardData; serial?: number }) {
  return (
    <article className="case-card">
      <div className="case-card-top">
        <span className="case-card-no">{serial ? `No.${String(serial).padStart(3, "0")}` : "CASE FILE"}</span>
        <span className="case-card-stars" aria-label={`重要度 ${c.rarity}`}>
          {"★".repeat(c.rarity)}
          {"☆".repeat(3 - c.rarity)}
        </span>
      </div>
      <h3 className="case-card-name">{c.name}</h3>
      <div className="case-card-meta">
        {c.court}
        <br />
        {c.date}{c.reporter ? `　${c.reporter}` : ""}
      </div>
      <div className="case-card-field">{c.field}</div>
      <p className="case-card-holding">{c.holding}</p>
      <div className="case-card-seal" aria-hidden>
        判
      </div>
    </article>
  );
}
