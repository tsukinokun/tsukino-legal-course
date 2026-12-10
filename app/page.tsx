import Link from "next/link";
import { PARTS, ALL_LESSONS } from "@/content/curriculum";
import { isPublished, publishedLessons, caseToLesson } from "@/lib/content";
import { CourseIndex, type IndexPart } from "@/components/CourseIndex";
import { TeacherFigure } from "@/components/Teacher";

export default function Home() {
  const published = publishedLessons();
  const first = published[0];
  const totalCards = Object.keys(caseToLesson()).length;

  const index: IndexPart[] = PARTS.map((p) => ({
    id: p.id,
    no: p.no,
    title: p.title,
    description: p.description,
    subjects: p.subjects.map((s) => ({
      id: s.id,
      title: s.title,
      emoji: s.emoji,
      chapters: s.chapters.map((c, ci) => ({
        id: c.id,
        no: ci + 1,
        title: c.title,
        description: c.description,
        lessons: c.lessons.map((l) => ({
          slug: l.slug,
          emoji: l.emoji,
          title: l.title,
          subtitle: l.subtitle,
          number: ALL_LESSONS.find((x) => x.slug === l.slug)!.number,
          published: isPublished(l.slug),
        })),
      })),
    })),
  }));

  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <p className="hero-status">● 開廷中</p>
          <h1>
            ゼロから、
            <br />
            司法試験合格まで。
          </h1>
          <p>
            法律を一度も学んだことがない人のための講座です。弁護士のつきの。先生といっしょに、条文の読み方から始めて、
            基本7科目、答案の書き方、短答、選択科目まで、一歩ずつ進みます。
          </p>
          <p>各回の最後の確認テストに合格すると、その回の重要判例の「判例カード」が手に入ります。</p>
          {first && (
            <Link href={`/lessons/${first.slug}`} className="btn btn-primary btn-large">
              第1回から始める ▶
            </Link>
          )}
        </div>
        <div className="hero-figure">
          <TeacherFigure height={300} />
        </div>
      </section>

      <CourseIndex parts={index} totalLessons={ALL_LESSONS.length} publishedCount={published.length} totalCards={totalCards} />
    </>
  );
}
