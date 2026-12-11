"use client";

import Link from "next/link";
import { useState } from "react";
import { authEnabled, getSupabase, useUser } from "@/lib/supabase";
import { authErrorMessage } from "@/lib/auth-errors";

/** パスワード再設定メールのリンクから来た人が、新しいパスワードを決める画面 */
export default function ResetPasswordPage() {
  const user = useUser();
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const { error } = await getSupabase()!.auth.updateUser({ password });
    setBusy(false);
    if (error) setError(authErrorMessage(error));
    else setDone(true);
  }

  if (!authEnabled) {
    return (
      <section className="auth">
        <h1 className="auth-title">パスワードの再設定</h1>
        <p>現在、ログイン機能は準備中です。</p>
      </section>
    );
  }
  if (user === undefined) return <section className="auth" aria-busy="true" />;

  return (
    <section className="auth">
      <p className="auth-eyebrow">再審手続</p>
      <h1 className="auth-title">パスワードの再設定</h1>
      {done ? (
        <>
          <p className="auth-notice">新しいパスワードにしました。次からはこのパスワードでログインできます。</p>
          <Link href="/" className="auth-btn">
            講座一覧へ
          </Link>
        </>
      ) : !user ? (
        <p>
          リンクの有効期限が切れたか、別のブラウザで開かれたようです。<Link href="/login">ログイン画面</Link>
          の「パスワードを忘れたとき」から、もう一度メールを送ってください。
        </p>
      ) : (
        <form className="auth-form" onSubmit={submit}>
          <label>
            新しいパスワード<small>（8文字以上）</small>
            <input
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}
          <button type="submit" className="auth-btn" disabled={busy}>
            {busy ? "送信中…" : "このパスワードにする"}
          </button>
        </form>
      )}
    </section>
  );
}
