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
          <div className="court-plaque">
            <span className="court-lamp" aria-hidden="true" />
            <span className="court-plaque-room">第1号法廷</span>
            <span className="court-plaque-status">開廷中</span>
          </div>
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
        <div className="hero-figure court-stage" aria-label="弁護人席に立つつきの。先生">
          <TeacherFigure height={300} />
          <div className="court-desk" aria-hidden="true">
            <span className="court-nameplate">弁護人　つきの。</span>
          </div>
        </div>
      </section>

      <CourseIndex parts={index} totalLessons={ALL_LESSONS.length} publishedCount={published.length} totalCards={totalCards} />
    </>
  );
}
