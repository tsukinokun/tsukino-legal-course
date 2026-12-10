import type { Metadata } from "next";
import { CASES } from "@/content/cases";
import { caseToLesson } from "@/lib/content";
import { CollectionGrid } from "@/components/CollectionGrid";

export const metadata: Metadata = { title: "判例ファイル" };

export default function CollectionPage() {
  const map = caseToLesson();
  const items = CASES.filter((c) => map[c.id])
    .map((c) => ({ card: c, lesson: map[c.id] }))
    .sort((a, b) => a.lesson.number - b.lesson.number);
  return (
    <>
      <p className="lesson-label">CASE FILE COLLECTION</p>
      <h1 className="lesson-h1">判例ファイル</h1>
      <p className="lesson-lead">確認テストに合格すると、その回の重要判例のカードがここに綴じられます。</p>
      <CollectionGrid items={items} />
    </>
  );
}
