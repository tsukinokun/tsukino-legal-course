import type { ReactNode } from "react";
import { TeacherFace } from "./Teacher";
import { Parties, Timeline, Flow, Compare } from "./Diagram";

// レッスン本文 (MDX) で使える部品。

export function Talk({ who, children }: { who: "tsukino" | "you"; children: ReactNode }) {
  const t = who === "tsukino";
  return (
    <div className={`talk ${t ? "talk-tsukino" : "talk-you"}`}>
      {/* アイコンはつきの。先生だけ。「あなた」は吹き出しのみ */}
      {t && (
        <div className="talk-icon">
          <TeacherFace />
        </div>
      )}
      <div className="talk-bubble">
        <div className="talk-name">{t ? "つきの。先生" : "あなた"}</div>
        <div className="talk-body">{children}</div>
      </div>
    </div>
  );
}

/** 条文の引用。children に条文の文言をそのまま書く。 */
export function Article({ law, no, children }: { law: string; no: string; children: ReactNode }) {
  return (
    <figure className="block article-block">
      <figcaption>
        <span className="block-tag">条文</span> {law} {no}
      </figcaption>
      <blockquote>{children}</blockquote>
    </figure>
  );
}

/** 判例の紹介 */
export function Case({ name, court, date, children }: { name: string; court: string; date: string; children: ReactNode }) {
  return (
    <section className="block case-block">
      <div className="block-head">
        <span className="block-tag">判例</span> <b>{name}</b>
        <span className="case-meta">
          {court}　{date}
        </span>
      </div>
      <div>{children}</div>
    </section>
  );
}

/** 答案で使う規範・論証 */
export function Rule({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <section className="block rule-block">
      <div className="block-head">
        <span className="block-tag">規範</span> {title && <b>{title}</b>}
      </div>
      <div>{children}</div>
    </section>
  );
}

export function Term({ word, reading, children }: { word: string; reading?: string; children: ReactNode }) {
  return (
    <dl className="block term-block">
      <dt>
        <span className="block-tag">用語</span> <b>{word}</b>
        {reading && <span className="reading">（{reading}）</span>}
      </dt>
      <dd>{children}</dd>
    </dl>
  );
}

export function Point({ children }: { children: ReactNode }) {
  return (
    <aside className="block point-block">
      <div className="block-head">
        <span className="block-tag">ここがポイント</span>
      </div>
      {children}
    </aside>
  );
}

export function Caution({ children }: { children: ReactNode }) {
  return (
    <aside className="block caution-block">
      <div className="block-head">
        <span className="block-tag">注意</span>
      </div>
      {children}
    </aside>
  );
}

export function Summary({ children }: { children: ReactNode }) {
  return (
    <section className="summary">
      <p className="summary-eyebrow">判決要旨</p>
      <h2>今日のまとめ</h2>
      <span className="summary-seal" aria-hidden="true">要旨</span>
      {children}
    </section>
  );
}

export const mdxComponents = { Talk, Article, Case, Rule, Term, Point, Caution, Summary, Parties, Timeline, Flow, Compare };
