"use client";

import Link from "next/link";
import { useProgress } from "@/lib/progress";
import { authEnabled, useUser } from "@/lib/supabase";

export type IndexLesson = { slug: string; emoji: string; title: string; subtitle?: string; number: number; published: boolean };
export type IndexChapter = { id: string; no: number; title: string; description: string; lessons: IndexLesson[] };
export type IndexSubject = { id: string; title: string; emoji: string; chapters: IndexChapter[] };
export type IndexPart = { id: string; no: number; title: string; description: string; subjects: IndexSubject[] };

export function CourseIndex({
  parts,
  totalLessons,
  publishedCount,
  totalCards,
}: {
  parts: IndexPart[];
  totalLessons: number;
  publishedCount: number;
  totalCards: number;
}) {
  const progress = useProgress();
  const user = useUser();
  const passed = progress ? Object.keys(progress.passed).length : null;
  const cards = progress ? progress.cards.length : null;
  const pct = passed === null ? null : Math.round((passed / totalLessons) * 1000) / 10;

  return (
    <>
      <section className="stats">
        <div className="stat">
          <div className="stat-label">合格した回</div>
          <div className="stat-value">
            {passed ?? "--"} <small>/ 公開中 {publishedCount}</small>
          </div>
        </div>
        <div className="stat">
          <div className="stat-label">判例カード</div>
          <div className="stat-value">
            {cards ?? "--"} <small>/ {totalCards}</small>
          </div>
        </div>
        <div className="stat">
          <div className="stat-label">合格までの道のり</div>
          <div className="stat-value">
            {pct ?? "--"}
            <small>%（全{totalLessons}回）</small>
          </div>
          <div className="bar">
            <div className="bar-fill" style={{ width: `${pct ?? 0}%` }} />
          </div>
        </div>
      </section>
      {authEnabled && user === null && (
        <p className="save-hint">
          記録はこの端末に保存されています。<Link href="/login">ログイン</Link>すると、別の端末でも続きから学べます。
        </p>
      )}

      <h2 className="section-title">講座一覧</h2>
      {parts.map((part) => (
        <section key={part.id} className="part">
          <div className="part-head">
            <span className="part-no">PART {part.no}</span>
            <h3>
              第{part.no}部　{part.title}
            </h3>
            <p>{part.description}</p>
          </div>
          {part.subjects.map((s) => {
            const lessons = s.chapters.flatMap((c) => c.lessons);
            const pub = lessons.filter((l) => l.published).length;
            const done = progress ? lessons.filter((l) => progress.passed[l.slug]).length : 0;
            return (
              <details key={s.id} className="subject" open={pub > 0}>
                <summary>
                  <span className="subject-title">
                    {s.emoji} {s.title}
                  </span>
                  <span className="subject-meta">
                    {pub > 0 ? `合格 ${done} / ${lessons.length}回` : `全${lessons.length}回・準備中`}
                  </span>
                </summary>
                {s.chapters.map((c) => (
                  <div key={c.id} className="chapter">
                    <div className="chapter-head">
                      <b>
                        第{c.no}章　{c.title}
                      </b>
                      <span>{c.description}</span>
                    </div>
                    <ul className="lesson-list">
                      {c.lessons.map((l) => {
                        const ok = !!progress?.passed[l.slug];
                        const inner = (
                          <>
                            <span className="lesson-no">第{l.number}回</span>
                            <span className="lesson-emoji">{l.emoji}</span>
                            <span className="lesson-text">
                              <span className="lesson-title">{l.title}</span>
                              {l.subtitle && <span className="lesson-sub">{l.subtitle}</span>}
                            </span>
                            <span className="lesson-state">{!l.published ? "準備中" : ok ? "✓ 合格" : ""}</span>
                          </>
                        );
                        return (
                          <li key={l.slug} className={`${l.published ? "" : "is-draft"} ${ok ? "is-passed" : ""}`}>
                            {l.published ? <Link href={`/lessons/${l.slug}`}>{inner}</Link> : <div>{inner}</div>}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </details>
            );
          })}
        </section>
      ))}
    </>
  );
}
