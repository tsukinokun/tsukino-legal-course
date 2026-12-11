import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ログイン",
  description: "ログインすると、合格記録と判例カードをアカウントに保存して、別の端末でも続きから学べます。",
  robots: { index: false, follow: false },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
