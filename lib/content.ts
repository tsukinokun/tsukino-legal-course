import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { ALL_LESSONS, FlatLesson } from "@/content/curriculum";

const LESSON_DIR = path.join(process.cwd(), "content", "lessons");
const QUIZ_DIR = path.join(process.cwd(), "content", "quizzes");

export type LessonMeta = {
  asOf: string; // この回が前提にしている法令の基準日
  case?: string; // 合格でもらえる判例カードの id
};

export type QuizQuestion = {
  q: string;
  choices: string[];
  answer: number;
  explanation: string;
};

export function isPublished(slug: string): boolean {
  return fs.existsSync(path.join(LESSON_DIR, `${slug}.mdx`));
}

export function publishedLessons(): FlatLesson[] {
  return ALL_LESSONS.filter((l) => isPublished(l.slug));
}

export function readLesson(slug: string): { meta: LessonMeta; body: string } {
  const raw = fs.readFileSync(path.join(LESSON_DIR, `${slug}.mdx`), "utf8");
  const { data, content } = matter(raw);
  return { meta: { asOf: String(data.asOf ?? ""), case: data.case ? String(data.case) : undefined }, body: content };
}

export function readQuiz(slug: string): QuizQuestion[] {
  const file = path.join(QUIZ_DIR, `${slug}.json`);
  if (!fs.existsSync(file)) return [];
  return JSON.parse(fs.readFileSync(file, "utf8")).questions as QuizQuestion[];
}

/** 判例カードの id → それがもらえるレッスン */
export function caseToLesson(): Record<string, { slug: string; number: number; title: string }> {
  const out: Record<string, { slug: string; number: number; title: string }> = {};
  for (const l of publishedLessons()) {
    const { meta } = readLesson(l.slug);
    if (meta.case) out[meta.case] = { slug: l.slug, number: l.number, title: l.title };
  }
  return out;
}
