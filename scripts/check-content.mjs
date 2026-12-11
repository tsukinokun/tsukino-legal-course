// 本文・テスト・判例カードの対応を点検する。`npm run check` で実行。
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const root = process.cwd();
const lessonDir = path.join(root, "content/lessons");
const quizDir = path.join(root, "content/quizzes");
const { ALL_LESSONS } = await import(new URL("../content/curriculum.ts", import.meta.url).href);
const slugs = new Set(ALL_LESSONS.map((l) => l.slug));
const cases = fs
  .readdirSync(path.join(root, "content"))
  .filter((f) => /^cases.*\.ts$/.test(f))
  .map((f) => fs.readFileSync(path.join(root, "content", f), "utf8"))
  .join("\n");
const caseIds = new Set([...cases.matchAll(/id: "([^"]+)"/g)].map((m) => m[1]));

let errors = 0;
const err = (m) => {
  errors++;
  console.error("✗ " + m);
};
const usedCases = new Map();

// slug は進捗の保存キー兼URL。重複は不可
{
  const seen = new Set();
  for (const l of ALL_LESSONS) {
    if (seen.has(l.slug)) err(`slug ${l.slug} が重複している`);
    seen.add(l.slug);
  }
}

for (const file of fs.readdirSync(lessonDir).filter((f) => f.endsWith(".mdx"))) {
  const slug = file.replace(/\.mdx$/, "");
  if (!slugs.has(slug)) err(`${slug}: curriculum.ts に slug がない`);
  const { data } = matter(fs.readFileSync(path.join(lessonDir, file), "utf8"));
  if (!data.asOf) err(`${slug}: frontmatter に asOf がない`);
  if (data.case) {
    if (!caseIds.has(data.case)) err(`${slug}: 判例カード ${data.case} が cases.ts にない`);
    if (usedCases.has(data.case)) err(`${slug}: 判例カード ${data.case} は ${usedCases.get(data.case)} でも使われている`);
    usedCases.set(data.case, slug);
  }
  const qf = path.join(quizDir, `${slug}.json`);
  if (!fs.existsSync(qf)) {
    err(`${slug}: テスト ${slug}.json がない`);
    continue;
  }
  const { questions } = JSON.parse(fs.readFileSync(qf, "utf8"));
  if (questions.length !== 5) err(`${slug}: テストが${questions.length}問（5問にする）`);
  questions.forEach((q, i) => {
    if (!q.q || !q.explanation) err(`${slug} 第${i + 1}問: 問題文か解説がない`);
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.choices.length)
      err(`${slug} 第${i + 1}問: answer が選択肢の範囲外`);
  });
}

// 振り仮名の辞書：読みはひらがなだけ、空の語は不可
{
  const { GLOSSARY } = await import(new URL("../content/glossary.ts", import.meta.url).href);
  for (const [word, reading] of Object.entries(GLOSSARY)) {
    if (!word.trim()) err(`glossary.ts: 空の用語がある`);
    if (!/^[ぁ-ゖー・]+$/.test(reading)) err(`glossary.ts: 「${word}」の読み「${reading}」がひらがなだけになっていない`);
  }
}

for (const id of caseIds) if (!usedCases.has(id)) console.warn(`△ 判例カード ${id} はどのレッスンでも使われていない`);

console.log(errors ? `\n${errors}件の問題があります` : `✓ ${fs.readdirSync(lessonDir).length}回分すべて問題なし`);
process.exit(errors ? 1 : 0);
