"use client";

// 進捗はブラウザの localStorage に保存する。
// ログインしていれば、同じ内容を Supabase の progress テーブルにも保存し、別の端末でも続きから学べるようにする。
import { useEffect, useState } from "react";
import { getSupabase } from "./supabase";

const KEY = "tsukino-law-progress-v1";
// この端末の記録が、どのアカウントのものか（未ログインで進めた記録は空）
const OWNER_KEY = "tsukino-law-progress-owner";
const EVENT = "tsukino-progress-change";
const SYNC_EVENT = "tsukino-sync-change";

export type Progress = {
  passed: Record<string, { score: number; at: string }>; // slug → 合格記録
  cards: string[]; // 集めた判例カードの id
};

export type SyncState = "off" | "syncing" | "synced" | "error";

const EMPTY: Progress = { passed: {}, cards: [] };

function normalize(p: unknown): Progress {
  const o = (p ?? {}) as Partial<Progress>;
  return { passed: o.passed ?? {}, cards: Array.isArray(o.cards) ? o.cards : [] };
}

export function loadProgress(): Progress {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    return normalize(JSON.parse(raw));
  } catch {
    return EMPTY;
  }
}

function saveLocal(p: Progress) {
  window.localStorage.setItem(KEY, JSON.stringify(p));
  window.dispatchEvent(new Event(EVENT));
}

/** 2つの記録を合わせる。カードは和集合、各回は高い点数と新しい日時。 */
export function mergeProgress(a: Progress, b: Progress): Progress {
  const passed: Progress["passed"] = { ...a.passed };
  for (const [slug, r] of Object.entries(b.passed)) {
    const x = passed[slug];
    passed[slug] = x ? { score: Math.max(x.score, r.score), at: x.at > r.at ? x.at : r.at } : r;
  }
  const cards = [...a.cards];
  for (const c of b.cards) if (!cards.includes(c)) cards.push(c);
  return { passed, cards };
}

function sameProgress(a: Progress, b: Progress): boolean {
  const ka = Object.keys(a.passed);
  if (ka.length !== Object.keys(b.passed).length || a.cards.length !== b.cards.length) return false;
  if (!a.cards.every((c) => b.cards.includes(c))) return false;
  return ka.every((k) => b.passed[k] && b.passed[k].score === a.passed[k].score && b.passed[k].at === a.passed[k].at);
}

// ---- サーバーとの同期 ----

let syncState: SyncState = "off";
let currentUserId: string | null = null;
let started = false;

function setSyncState(s: SyncState) {
  syncState = s;
  window.dispatchEvent(new Event(SYNC_EVENT));
}

async function fetchRemote(userId: string): Promise<Progress | null> {
  const sb = getSupabase();
  if (!sb) return null;
  const { data, error } = await sb.from("progress").select("data").eq("user_id", userId).maybeSingle();
  if (error) throw error;
  return data ? normalize(data.data) : null;
}

async function writeRemote(userId: string, p: Progress) {
  const sb = getSupabase();
  if (!sb) return;
  const { error } = await sb
    .from("progress")
    .upsert({ user_id: userId, data: p, updated_at: new Date().toISOString() }, { onConflict: "user_id" });
  if (error) throw error;
}

/** サーバーの記録と手元の記録を合わせて、両方に保存する。 */
async function syncNow(userId: string) {
  setSyncState("syncing");
  try {
    const remote = await fetchRemote(userId);
    const owner = window.localStorage.getItem(OWNER_KEY);
    // 別のアカウントの記録が手元に残っていたら、混ぜずにサーバーの記録を使う
    const local = owner && owner !== userId ? EMPTY : loadProgress();
    const merged = mergeProgress(remote ?? EMPTY, local);
    window.localStorage.setItem(OWNER_KEY, userId);
    saveLocal(merged);
    // サーバーの記録が既に同じなら書き込まない
    if (!remote || !sameProgress(merged, remote))
      await writeRemote(userId, merged);
    if (currentUserId === userId) setSyncState("synced");
  } catch (e) {
    console.error("学習記録の同期に失敗しました", e);
    if (currentUserId === userId) setSyncState("error");
  }
}

/** ログイン状態を見張って同期を始める（何度呼んでも1回だけ）。 */
export function startSync() {
  if (started || typeof window === "undefined") return;
  started = true;
  const sb = getSupabase();
  if (!sb) return;
  sb.auth.onAuthStateChange((event, session) => {
    const id = session?.user?.id ?? null;
    if (!id) {
      currentUserId = null;
      setSyncState("off");
      return;
    }
    // トークン更新などでは同期し直さない
    if (id === currentUserId && event !== "SIGNED_IN") return;
    const changed = id !== currentUserId;
    currentUserId = id;
    if (changed || event === "SIGNED_IN") void syncNow(id);
  });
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
  saveLocal(p);
  // 別の端末で増えた分を消さないよう、サーバーの記録と合わせてから保存する
  if (currentUserId) void syncNow(currentUserId);
  return newCard;
}

export async function resetProgress() {
  saveLocal(EMPTY);
  if (currentUserId) {
    setSyncState("syncing");
    try {
      await writeRemote(currentUserId, EMPTY);
      setSyncState("synced");
    } catch (e) {
      console.error(e);
      setSyncState("error");
    }
  }
}

/** ログアウトのとき、この端末の記録も消す（共用の端末向け）。 */
export function clearLocalProgress() {
  window.localStorage.removeItem(OWNER_KEY);
  saveLocal(EMPTY);
}

/** 進捗を読む。サーバー描画と最初の描画では null（まだ読めていない）。 */
export function useProgress(): Progress | null {
  const [p, setP] = useState<Progress | null>(null);
  useEffect(() => {
    startSync();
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

/** 同期の状態（ヘッダーの表示用） */
export function useSyncState(): SyncState {
  const [s, setS] = useState<SyncState>("off");
  useEffect(() => {
    startSync();
    const update = () => setS(syncState);
    update();
    window.addEventListener(SYNC_EVENT, update);
    return () => window.removeEventListener(SYNC_EVENT, update);
  }, []);
  return s;
}
