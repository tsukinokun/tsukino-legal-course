"use client";

import Link from "next/link";
import type { CaseCardData } from "@/content/cases";
import { useProgress } from "@/lib/progress";
import { CaseCard } from "./CaseCard";

type Item = { card: CaseCardData; lesson: { slug: string; number: number; title: string } };

export function CollectionGrid({ items }: { items: Item[] }) {
  const progress = useProgress();
  const owned = new Set(progress?.cards ?? []);
  return (
    <>
      <p className="collection-count">
        集めた判例カード：<b>{progress ? items.filter((i) => owned.has(i.card.id)).length : "-"}</b> / {items.length}
      </p>
      <div className="card-grid">
        {items.map(({ card, lesson }, i) =>
          owned.has(card.id) ? (
            <CaseCard key={card.id} c={card} serial={i + 1} />
          ) : (
            <Link key={card.id} href={`/lessons/${lesson.slug}`} className="case-card is-locked">
              <div className="case-card-top">
                <span className="case-card-no">No.{String(i + 1).padStart(3, "0")}</span>
              </div>
              <div className="locked-mark">？</div>
              <p>
                第{lesson.number}回「{lesson.title}」の
                <br />
                確認テストに合格すると入手
              </p>
            </Link>
          ),
        )}
      </div>
    </>
  );
}
