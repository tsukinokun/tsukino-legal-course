# つきの。法律講座

法律を学んだことのない人が、司法試験に合格できる力をつけるための講座サイト（Next.js + MDX）。

```
npm install
npm run dev     # http://localhost:3000
npm run check   # 本文・テスト・判例カードの対応を点検
npm run build
```

## レッスンを追加するとき

1. `content/curriculum.ts` で、そのレッスンに `slug` をつける（4つ目の要素）。公開後は slug を変えない（進捗の保存キーになる）
2. `content/lessons/<slug>.mdx` に本文を書く。frontmatter に `asOf`（法令の基準日）と、あれば `case`（判例カードの id）
3. `content/quizzes/<slug>.json` に5問（4問正解で合格）
4. 判例カードを使うなら `content/cases.ts` に追加。出典は判例集で確認できるものだけ
5. 本文に新しい法律用語が出てきたら、`content/glossary.ts` に読みを足す（各回で最初に出たところに振り仮名がつく）
6. `npm run check` と `npm run build`

本文で使える部品：`<Talk who="tsukino|you">`、`<Article law no>`、`<Case name court date>`、`<Rule title>`、`<Term word reading>`、`<Point>`、`<Caution>`、`<Summary>`

## 先生の画像

`public/images/tsukino.png` に置くと自動で使われる。ないときは仮の絵（`tsukino-placeholder.svg`）になる。

## ログインと学習記録の保存（Supabase）

ログインすると、合格記録と判例カードを Supabase に保存し、別の端末でも続きから学べる。環境変数がなければログインは表示されず、記録はブラウザ（localStorage）にだけ保存される。

1. [Supabase](https://supabase.com) でプロジェクトを作る
2. SQL Editor で `supabase/schema.sql` を実行する（`progress` テーブルと、自分の行だけ読み書きできる設定）
3. Authentication → URL Configuration
   - Site URL：`https://tsukino-legal-course.vercel.app`
   - Redirect URLs：`https://tsukino-legal-course.vercel.app/**` と `http://localhost:3000/**`
4. Authentication → Sign In / Providers
   - Email：有効（パスワード・メールのリンクの両方で使う）
   - Google：有効にして、Google Cloud で作った OAuth クライアントの ID とシークレットを入れる（Google 側の「承認済みのリダイレクト URI」には Supabase の画面に出る callback URL を登録）
5. `.env.example` を `.env.local` にコピーして、プロジェクトの URL と、Project Settings → API Keys の Publishable key（`sb_publishable_` で始まる）を入れる。古い anon key は2027年に廃止予定なので使わない。Vercel の Environment Variables にも同じ2つを入れて再デプロイ

メールの送信は、Supabase 標準のままだと1時間に数通までしか送れない。利用者が増えたら Authentication → Emails で独自の SMTP を設定する。
