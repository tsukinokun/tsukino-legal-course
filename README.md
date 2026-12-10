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
5. `npm run check` と `npm run build`

本文で使える部品：`<Talk who="tsukino|you">`、`<Article law no>`、`<Case name court date>`、`<Rule title>`、`<Term word reading>`、`<Point>`、`<Caution>`、`<Summary>`

## 先生の画像

`public/images/tsukino.png` に置くと自動で使われる。ないときは仮の絵（`tsukino-placeholder.svg`）になる。
