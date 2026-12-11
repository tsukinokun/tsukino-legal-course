"use client";

import Link from "next/link";
import { useState } from "react";
import type { User } from "@supabase/supabase-js";
import { authEnabled, displayName, getSupabase, siteOrigin, useProviders, useUser } from "@/lib/supabase";
import { clearLocalProgress, useProgress, useSyncState } from "@/lib/progress";
import { authErrorMessage } from "@/lib/auth-errors";

type Mode = "signin" | "signup" | "link" | "forgot";

const SYNC_TEXT = {
  off: "—",
  syncing: "アカウントに保存しています…",
  synced: "アカウントに保存済みです",
  error: "保存できませんでした。通信状態を確かめて、ページを開き直してください",
} as const;

export default function LoginPage() {
  const user = useUser();

  if (!authEnabled) {
    return (
      <section className="auth">
        <h1 className="auth-title">ログイン</h1>
        <p>現在、ログイン機能は準備中です。学習記録はこの端末のブラウザに保存されています。</p>
        <p>
          <Link href="/">講座一覧へ戻る</Link>
        </p>
      </section>
    );
  }
  if (user === undefined) return <section className="auth" aria-busy="true" />;
  return user ? <Account user={user} /> : <SignIn />;
}

function Account({ user }: { user: User }) {
  const progress = useProgress();
  const sync = useSyncState();
  const [clearLocal, setClearLocal] = useState(false);
  const [busy, setBusy] = useState(false);

  async function signOut() {
    setBusy(true);
    await getSupabase()!.auth.signOut();
    if (clearLocal) clearLocalProgress();
    setBusy(false);
  }

  return (
    <section className="auth">
      <p className="auth-eyebrow">出廷記録</p>
      <h1 className="auth-title">{displayName(user)} さん</h1>
      {user.email && <p className="auth-muted">{user.email}</p>}
      <dl className="auth-stats">
        <div>
          <dt>合格した回</dt>
          <dd>{progress ? Object.keys(progress.passed).length : "--"}</dd>
        </div>
        <div>
          <dt>判例カード</dt>
          <dd>{progress ? progress.cards.length : "--"}</dd>
        </div>
      </dl>
      <p className={`auth-sync sync-text-${sync}`}>
        <span className={`sync-dot sync-${sync}`} aria-hidden="true" /> {SYNC_TEXT[sync]}
      </p>
      <p>別の端末でも同じ方法でログインすると、続きから学べます。</p>
      <div className="auth-actions">
        <Link href="/" className="auth-btn">
          講座一覧へ
        </Link>
      </div>
      <hr className="auth-hr" />
      <label className="auth-check">
        <input type="checkbox" checked={clearLocal} onChange={(e) => setClearLocal(e.target.checked)} />
        この端末に残っている記録も消す（共用のパソコンなど）
      </label>
      <button type="button" className="auth-btn auth-btn-sub" onClick={signOut} disabled={busy}>
        ログアウト
      </button>
    </section>
  );
}

function SignIn() {
  const providers = useProviders();
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const sb = getSupabase()!;
  const back = `${siteOrigin()}/login`;

  function switchMode(m: Mode) {
    setMode(m);
    setError("");
    setNotice("");
  }

  async function google() {
    setError("");
    const { error } = await sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: back } });
    if (error) setError(authErrorMessage(error));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setNotice("");
    try {
      if (mode === "signin") {
        const { error } = await sb.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else if (mode === "signup") {
        const { data, error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: back } });
        if (error) throw error;
        if (!data.session) setNotice("確認のメールを送りました。メールのリンクを開くと登録が完了します。");
      } else if (mode === "link") {
        const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: back } });
        if (error) throw error;
        setNotice("ログイン用のリンクをメールで送りました。リンクを開いたブラウザでログインされます。");
      } else {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${siteOrigin()}/login/reset` });
        if (error) throw error;
        setNotice("パスワード再設定のメールを送りました。メールのリンクを開いて、新しいパスワードを決めてください。");
      }
    } catch (err) {
      setError(authErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  const needsPassword = mode === "signin" || mode === "signup";
  const submitLabel = { signin: "ログイン", signup: "登録する", link: "リンクを送る", forgot: "再設定メールを送る" }[mode];

  return (
    <section className="auth">
      <p className="auth-eyebrow">入廷手続</p>
      <h1 className="auth-title">ログイン</h1>
      <p>ログインすると、合格記録と判例カードがアカウントに保存され、別の端末でも続きから学べます。ログイン前にこの端末で進めた分も引き継がれます。</p>

      {/* Google ログインは Supabase で有効にしてあるときだけ出す */}
      {providers?.google && (
        <>
          <button type="button" className="auth-btn auth-google" onClick={google}>
            <GoogleMark /> Google でログイン
          </button>
          <div className="auth-or">
            <span>またはメールアドレスで</span>
          </div>
        </>
      )}

      <div className="auth-tabs" role="tablist">
        {(
          [
            ["signin", "パスワードでログイン"],
            ["signup", "新規登録"],
            ["link", "メールでリンクを受け取る"],
          ] as const
        ).map(([m, label]) => (
          <button key={m} type="button" role="tab" aria-selected={mode === m} className="auth-tab" onClick={() => switchMode(m)}>
            {label}
          </button>
        ))}
      </div>

      <form className="auth-form" onSubmit={submit}>
        {mode === "link" && <p className="auth-muted">パスワードは要りません。届いたメールのリンクを開くだけでログインできます。</p>}
        {mode === "forgot" && <p className="auth-muted">登録したメールアドレスに、パスワードを決め直すためのリンクを送ります。</p>}
        <label>
          メールアドレス
          <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        {needsPassword && (
          <label>
            パスワード{mode === "signup" && <small>（8文字以上）</small>}
            <input
              type="password"
              required
              minLength={mode === "signup" ? 8 : undefined}
              autoComplete={mode === "signup" ? "new-password" : "current-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
        )}
        {error && (
          <p className="auth-error" role="alert">
            {error}
          </p>
        )}
        {notice && (
          <p className="auth-notice" role="status">
            {notice}
          </p>
        )}
        <button type="submit" className="auth-btn" disabled={busy}>
          {busy ? "送信中…" : submitLabel}
        </button>
        {mode === "signin" && (
          <button type="button" className="auth-link" onClick={() => switchMode("forgot")}>
            パスワードを忘れたとき
          </button>
        )}
        {mode === "forgot" && (
          <button type="button" className="auth-link" onClick={() => switchMode("signin")}>
            ログインに戻る
          </button>
        )}
      </form>
    </section>
  );
}

function GoogleMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}
