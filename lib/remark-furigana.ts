// remark プラグイン：各回の本文で、辞書（content/glossary.ts）の用語が最初に出たところに振り仮名をつける。
// 長い語を優先して探す（「同時履行の抗弁権」があれば「抗弁権」より先にそれを使う）。
// 長い語の中に含まれる短い語も、その時点で「既出」とみなす。
import { GLOSSARY } from "@/content/glossary";

type Node = {
  type: string;
  value?: string;
  name?: string | null;
  attributes?: { type: string; name?: string; value?: unknown }[];
  children?: Node[];
};

// 先頭の文字 → その文字で始まる用語（長い順）
const BY_FIRST = new Map<string, string[]>();
// 用語 → その中に含まれる用語（自分を含む）
const CONTAINS = new Map<string, string[]>();
{
  const words = Object.keys(GLOSSARY).sort((a, b) => b.length - a.length);
  for (const w of words) {
    const list = BY_FIRST.get(w[0]) ?? [];
    list.push(w);
    BY_FIRST.set(w[0], list);
    CONTAINS.set(
      w,
      words.filter((x) => w.includes(x)),
    );
  }
}

// 中を見ない要素
const SKIP = new Set(["code", "inlineCode", "link", "linkReference", "definition", "html"]);
const SKIP_JSX = new Set(["ruby", "rt", "a", "code"]);

function findAt(text: string, i: number): string | null {
  const list = BY_FIRST.get(text[i]);
  if (!list) return null;
  for (const w of list) if (text.startsWith(w, i)) return w;
  return null;
}

function markSeen(seen: Set<string>, word: string) {
  for (const w of CONTAINS.get(word) ?? [word]) seen.add(w);
}

/** 文字列の中に出てくる用語を、すべて既出にする（<Term word> の分） */
function markAllIn(text: string, seen: Set<string>) {
  for (let i = 0; i < text.length; ) {
    const w = findAt(text, i);
    if (w) {
      markSeen(seen, w);
      i += w.length;
    } else i++;
  }
}

function ruby(word: string, reading: string): Node {
  return {
    type: "mdxJsxTextElement",
    name: "ruby",
    attributes: [],
    children: [
      { type: "text", value: word },
      { type: "mdxJsxTextElement", name: "rt", attributes: [], children: [{ type: "text", value: reading }] },
    ],
  };
}

/** text ノードを、振り仮名つきのノード列に分ける。変化がなければ null */
function splitText(value: string, seen: Set<string>): Node[] | null {
  const out: Node[] = [];
  let buf = "";
  let changed = false;
  for (let i = 0; i < value.length; ) {
    const w = findAt(value, i);
    if (!w) {
      buf += value[i++];
      continue;
    }
    if (seen.has(w)) {
      buf += w;
    } else {
      if (buf) out.push({ type: "text", value: buf });
      buf = "";
      out.push(ruby(w, GLOSSARY[w]));
      changed = true;
    }
    markSeen(seen, w);
    i += w.length;
  }
  if (!changed) return null;
  if (buf) out.push({ type: "text", value: buf });
  return out;
}

function walk(node: Node, seen: Set<string>) {
  if (!node.children) return;
  const next: Node[] = [];
  for (const child of node.children) {
    if (child.type === "text" && child.value) {
      const parts = splitText(child.value, seen);
      if (parts) next.push(...parts);
      else next.push(child);
      continue;
    }
    if (SKIP.has(child.type)) {
      next.push(child);
      continue;
    }
    if (child.type === "mdxJsxFlowElement" || child.type === "mdxJsxTextElement") {
      if (child.name && SKIP_JSX.has(child.name)) {
        next.push(child);
        continue;
      }
      // <Term word="…" reading="…"> は読みを自分で表示するので、その語は既出にする
      if (child.name === "Term") {
        const word = child.attributes?.find((a) => a.name === "word")?.value;
        if (typeof word === "string") markAllIn(word, seen);
      }
    }
    walk(child, seen);
    next.push(child);
  }
  node.children = next;
}

export default function remarkFurigana() {
  return (tree: Node) => {
    walk(tree, new Set());
  };
}
