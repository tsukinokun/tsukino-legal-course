"use client";

// ログイン（Supabase）。環境変数がなければ null になり、サイトはログインなし（この端末だけに保存）で動く。
import { createClient, type SupabaseClient, type User } from "@supabase/supabase-js";
import { useEffect, useState } from "react";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

let client: SupabaseClient | null = null;

export const authEnabled = !!(url && anonKey);

export function getSupabase(): SupabaseClient | null {
  if (!authEnabled || typeof window === "undefined") return null;
  if (!client) {
    // メールのリンクは、送った時と別のブラウザ（スマホのメールアプリ内ブラウザなど）で開かれることが多い。
    // PKCE だと同じブラウザでしか開けないので、どのブラウザで開いてもログインできる implicit にする。
    client = createClient(url!, anonKey!, {
      auth: { flowType: "implicit", detectSessionInUrl: true, persistSession: true, autoRefreshToken: true },
    });
  }
  return client;
}

/** ログイン中のユーザー。読み込み中は undefined、未ログインは null。 */
export function useUser(): User | null | undefined {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  useEffect(() => {
    const sb = getSupabase();
    if (!sb) {
      setUser(null);
      return;
    }
    sb.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
    const { data } = sb.auth.onAuthStateChange((_e, session) => setUser(session?.user ?? null));
    return () => data.subscription.unsubscribe();
  }, []);
  return user;
}

/** Supabase で有効になっているログイン方法（Google など）。読み込み中は null。 */
export function useProviders(): Record<string, boolean> | null {
  const [p, setP] = useState<Record<string, boolean> | null>(null);
  useEffect(() => {
    if (!authEnabled) return;
    fetch(`${url}/auth/v1/settings`, { headers: { apikey: anonKey! } })
      .then((r) => r.json())
      .then((d) => setP(d.external ?? {}))
      .catch(() => setP({}));
  }, []);
  return p;
}

/** ログイン後に戻る先（今のサイトのURL）。 */
export function siteOrigin(): string {
  return typeof window === "undefined" ? "" : window.location.origin;
}

/** 表示用の名前 */
export function displayName(user: User): string {
  const m = user.user_metadata ?? {};
  return (m.full_name as string) || (m.name as string) || user.email || "ログイン中";
}
