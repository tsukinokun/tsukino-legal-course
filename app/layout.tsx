import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { DotGothic16 } from "next/font/google";
import { ThemeToggle, themeInitScript } from "@/components/ThemeToggle";
import { Ticker } from "@/components/Ticker";
import { OG_IMAGE, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const dot = DotGothic16({ weight: "400", subsets: ["latin"], variable: "--font-dot", display: "swap" });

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
    { media: "(prefers-color-scheme: light)", color: "#172039" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1426" },
  ],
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
