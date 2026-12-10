import type { Metadata } from "next";
import Link from "next/link";
import { DotGothic16 } from "next/font/google";
import { ThemeToggle, themeInitScript } from "@/components/ThemeToggle";
import { Ticker } from "@/components/Ticker";
import "./globals.css";

const dot = DotGothic16({ weight: "400", subsets: ["latin"], variable: "--font-dot", display: "swap" });

export const metadata: Metadata = {
  title: { default: "つきの。法律講座", template: "%s｜つきの。法律講座" },
  description: "法律を学んだことのない人が、司法試験に合格できる力をつけるための講座。弁護士のつきの。先生と、条文と判例を一歩ずつ。",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={dot.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <header className="site-header">
          <div className="container header-inner">
            <Link href="/" className="site-title">
              <span className="site-title-ja">つきの。法律講座</span>
              <span className="site-title-en">TSUKINO LAW SCHOOL</span>
            </Link>
            <nav className="site-nav">
              <Link href="/">講座一覧</Link>
              <Link href="/collection">判例ファイル</Link>
              <ThemeToggle />
            </nav>
          </div>
        </header>
        <Ticker />
        <main className="container main">{children}</main>
        <footer className="site-footer">
          <div className="container">
            <p>
              この講座は法律の学習を目的としたもので、個別の事件についての法的助言ではありません。実際の問題については弁護士などの専門家に相談してください。
              法令・判例の情報は各回に記した基準日時点のものです。試験制度の最新情報は法務省の発表で確認してください。
            </p>
            <p>© つきの。</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
