"use client";

import Link from "next/link";
import { authEnabled, displayName, useUser } from "@/lib/supabase";
import { useSyncState } from "@/lib/progress";

const SYNC_LABEL = { off: "", syncing: "保存中…", synced: "保存済み", error: "保存できませんでした" } as const;

/** ヘッダーのログインボタン。Supabase の設定がないときは何も出さない。 */
export function AccountButton() {
  const user = useUser();
  const sync = useSyncState();
  if (!authEnabled || user === undefined) return null;
  if (!user) {
    return (
      <Link href="/login" className="account-button">
        ログイン
      </Link>
    );
  }
  return (
    <Link href="/login" className="account-button account-in" title={`${displayName(user)}（${SYNC_LABEL[sync] || "ログイン中"}）`}>
      <span className={`sync-dot sync-${sync}`} aria-hidden="true" />
      <span className="account-name">{displayName(user)}</span>
    </Link>
  );
}
