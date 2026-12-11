// Supabase のエラーを、利用者に分かる日本語にする。

export function authErrorMessage(err: unknown): string {
  const e = (err ?? {}) as { message?: string; code?: string; status?: number };
  const msg = (e.message ?? "").toLowerCase();
  const code = e.code ?? "";
  if (code === "invalid_credentials" || msg.includes("invalid login credentials"))
    return "メールアドレスかパスワードが違います。";
  if (code === "email_not_confirmed" || msg.includes("email not confirmed"))
    return "メールアドレスの確認がまだです。届いた確認メールのリンクを開いてください。";
  if (code === "user_already_exists" || msg.includes("already registered"))
    return "このメールアドレスは登録済みです。「パスワードでログイン」からログインしてください。";
  if (code === "weak_password" || msg.includes("password should be"))
    return "パスワードが短すぎるか、簡単すぎます。8文字以上で、推測されにくいものにしてください。";
  if (code === "same_password") return "今と同じパスワードです。別のパスワードにしてください。";
  if (code === "over_email_send_rate_limit" || e.status === 429 || msg.includes("rate limit"))
    return "短い時間にメールを送りすぎました。しばらく待ってからもう一度お試しください。";
  if (code === "validation_failed" || msg.includes("invalid format") || msg.includes("unable to validate email"))
    return "メールアドレスの形が正しくありません。";
  if (code === "provider_disabled" || msg.includes("provider is not enabled"))
    return "このログイン方法は、いまは使えません。";
  if (msg.includes("failed to fetch") || msg.includes("network"))
    return "通信できませんでした。インターネットにつながっているか確かめてください。";
  return `うまくいきませんでした。時間をおいてもう一度お試しください。（${e.message ?? "不明なエラー"}）`;
}
