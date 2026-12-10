"use client";

// 進捗はブラウザの localStorage に保存する（ログインなし）。
import { useEffect, useState } from "react";

const KEY = "tsukino-law-progress-v1";
const EVENT = "tsukino-progress-change";

export type Progress = {
  passed: Record<string, { score: number; at: string }>; // slug → 合格記録
  cards: string[]; // 集めた判例カードの id
};

const EMPTY: Progress = { passed: {}, cards: [] };

export function loadProgress(): Progress {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    const p = JSON.parse(raw);
    return { passed: p.passed ?? {}, cards: p.cards ?? [] };
  } catch {
    return EMPTY;
  }
}

function save(p: Progress) {
  window.localStorage.setItem(KEY, JSON.stringify(p));
  window.dispatchEvent(new Event(EVENT));
}

/** 合格を記録する。新しくカードを手に入れたら true を返す。 */
export function recordPass(slug: string, score: number, caseId?: string): boolean {
  const p = loadProgress();
  const prev = p.passed[slug];
  p.passed[slug] = { score: Math.max(score, prev?.score ?? 0), at: new Date().toISOString() };
  let newCard = false;
  if (caseId && !p.cards.includes(caseId)) {
    p.cards = [...p.cards, caseId];
    newCard = true;
  }
  save(p);
  return newCard;
}

export function resetProgress() {
  save(EMPTY);
}

/** 進捗を読む。サーバー描画と最初の描画では null（まだ読めていない）。 */
export function useProgress(): Progress | null {
  const [p, setP] = useState<Progress | null>(null);
  useEffect(() => {
    const update = () => setP(loadProgress());
    update();
    window.addEventListener(EVENT, update);
    window.addEventListener("storage", update);
    return () => {
      window.removeEventListener(EVENT, update);
      window.removeEventListener("storage", update);
    };
  }, []);
  return p;
}
