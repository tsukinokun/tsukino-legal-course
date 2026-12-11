import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { DotGothic16, Noto_Serif_JP } from "next/font/google";
import { ThemeToggle, themeInitScript } from "@/components/ThemeToggle";
import { AccountButton } from "@/components/AccountButton";
import { Ticker } from "@/components/Ticker";
import { ScalesEmblem } from "@/components/Emblem";
import { OG_IMAGE, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const dot = DotGothic16({ weight: "400", subsets: ["latin"], variable: "--font-dot", display: "swap" });
// 見出しは判決書のような明朝体にする
const serif = Noto_Serif_JP({ weight: ["600", "700"], subsets: ["latin"], variable: "--font-serif-jp", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME}｜ゼロから司法試験合格まで`, template: `%s｜${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: ["司法試験", "予備試験", "法律", "独学", "初心者", "憲法", "民法", "刑法", "判例", "論文", "短答", "無料講座"],
  authors: [{ name: "つきの。" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: SITE_NAME,
    url: "/",
    title: `${SITE_NAME}｜ゼロから司法試験合格まで`,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME}｜ゼロから司法試験合格まで`,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#3a2417" },
    { media: "(prefers-color-scheme: dark)", color: "#1b120b" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={`${dot.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <header className="site-header">
          <div className="container header-inner">
            <Link href="/" className="site-title">
              <ScalesEmblem />
              <span className="site-title-text">
                <span className="site-title-ja">つきの。法律講座</span>
                <span className="site-title-en">TSUKINO LAW SCHOOL</span>
              </span>
            </Link>
            <nav className="site-nav">
              <Link href="/">講座一覧</Link>
              <Link href="/collection">判例ファイル</Link>
              <AccountButton />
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
            <p className="footer-close">
              <ScalesEmblem size={18} /> 本日の講義は、これにて閉廷 <ScalesEmblem size={18} />
            </p>
            <p>© つきの。</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
