// レッスン本文 (MDX) で使う図解の部品。
// 本文に { } を書かずにすむよう、属性はすべて文字列で受け取る。
//   区切り：要素は「,」、名前とラベルは最初の「:」、項目の中の改行は「／」
// 例：
//   <Parties title="二重譲渡" nodes="A:売主,B:第1買主,C:第2買主" edges="A>B:売買①,A>C:売買②" />
//   <Timeline title="取得時効と登記" items="平成元年:Bが占有開始,平成21年:時効完成,平成22年:AがCに売却・登記" />
//   <Flow title="訴訟の流れ" steps="訴えの提起,訴状審査,送達,口頭弁論,判決" />
//   <Compare title="承継的共犯" heads="肯定説,否定説" left="理由／先行者の行為を利用" right="理由／因果性がない" />

type Node = { id: string; label: string };
type Edge = { from: string; to: string; label: string; both: boolean; plain: boolean };

const split = (s = "") =>
  s
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean);

const pair = (s: string): [string, string] => {
  const i = s.indexOf(":");
  return i < 0 ? [s, ""] : [s.slice(0, i).trim(), s.slice(i + 1).trim()];
};

const lines = (s: string) => s.split("／").map((x) => x.trim()).filter(Boolean);

function Frame({ title, note, children }: { title?: string; note?: string; children: React.ReactNode }) {
  return (
    <figure className="diagram">
      {title && (
        <figcaption className="diagram-title">
          <span className="block-tag">図解</span> {title}
        </figcaption>
      )}
      <div className="diagram-body">{children}</div>
      {note && <p className="diagram-note">{note}</p>}
    </figure>
  );
}

/** 当事者関係図。edges は「A>B:ラベル」（矢印）、「A<>B:ラベル」（双方向）、「A-B:ラベル」（線のみ） */
export function Parties({ title, nodes, edges, note }: { title?: string; nodes: string; edges?: string; note?: string }) {
  const ns: Node[] = split(nodes).map((s) => {
    const [id, label] = pair(s);
    return { id, label };
  });
  const es: Edge[] = split(edges).map((s) => {
    const [rel, label] = pair(s);
    const both = rel.includes("<>");
    const plain = !both && rel.includes("-") && !rel.includes(">");
    const [from, to] = rel.split(/<>|>|-/).map((x) => x.trim());
    return { from, to, label, both, plain };
  });

  // 配置：3人なら三角形（上に1人、下に2人）、それ以外は横一列
  // 箱の幅は一番長いラベルに合わせる（1文字およそ14px）
  const W = Math.max(150, ...ns.map((n) => n.label.length * 14 + 28));
  const H = 62;
  const pos = new Map<string, { x: number; y: number }>();
  let vw: number;
  let vh: number;
  if (ns.length === 3) {
    vw = Math.max(520, W * 2 + 200);
    vh = 300;
    pos.set(ns[0].id, { x: vw / 2, y: 50 });
    pos.set(ns[1].id, { x: W / 2 + 10, y: 240 });
    pos.set(ns[2].id, { x: vw - W / 2 - 10, y: 240 });
  } else if (ns.length === 4) {
    vw = Math.max(560, W * 2 + 220);
    vh = 300;
    pos.set(ns[0].id, { x: W / 2 + 10, y: 50 });
    pos.set(ns[1].id, { x: vw - W / 2 - 10, y: 50 });
    pos.set(ns[2].id, { x: W / 2 + 10, y: 240 });
    pos.set(ns[3].id, { x: vw - W / 2 - 10, y: 240 });
  } else {
    const gap = W + 90;
    vw = Math.max(1, ns.length - 1) * gap + W + 40;
    vh = 130;
    ns.forEach((n, i) => pos.set(n.id, { x: 20 + W / 2 + i * gap, y: 65 }));
  }

  // 箱の縁で止まる線の端点
  const clip = (a: { x: number; y: number }, b: { x: number; y: number }) => {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const t = Math.min(Math.abs((W / 2 + 6) / (dx || 1e-6)), Math.abs((H / 2 + 6) / (dy || 1e-6)));
    return { x: a.x + dx * t, y: a.y + dy * t };
  };

  const desc = es
    .map((e) => {
      const f = ns.find((n) => n.id === e.from)?.label || e.from;
      const t = ns.find((n) => n.id === e.to)?.label || e.to;
      return `${e.from}（${f}）${e.both ? "⇔" : e.plain ? "―" : "→"}${e.to}（${t}）${e.label ? "：" + e.label : ""}`;
    })
    .join("。");

  return (
    <Frame title={title} note={note}>
      <svg className="parties" viewBox={`0 0 ${vw} ${vh}`} role="img" aria-label={`${title ?? "関係図"}。${desc}`}>
        <defs>
          <marker id="dg-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 Z" className="dg-arrowhead" />
          </marker>
        </defs>
        {es.map((e, i) => {
          const a0 = pos.get(e.from);
          const b0 = pos.get(e.to);
          if (!a0 || !b0) return null;
          const a = clip(a0, b0);
          const b = clip(b0, a0);
          // 同じ二人の間に複数の線があるときは少しずらす
          const same = es.filter((x) => (x.from === e.from && x.to === e.to) || (x.from === e.to && x.to === e.from));
          const k = same.indexOf(e);
          const off = same.length > 1 ? (k - (same.length - 1) / 2) * 22 : 0;
          const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
          const ox = (-(b.y - a.y) / len) * off;
          const oy = ((b.x - a.x) / len) * off;
          const mx = (a.x + b.x) / 2 + ox;
          const my = (a.y + b.y) / 2 + oy;
          return (
            <g key={i}>
              <line
                x1={a.x + ox}
                y1={a.y + oy}
                x2={b.x + ox}
                y2={b.y + oy}
                className="dg-edge"
                markerEnd={e.plain ? undefined : "url(#dg-arrow)"}
                markerStart={e.both ? "url(#dg-arrow)" : undefined}
              />
              {e.label && (
                <g>
                  <rect x={mx - e.label.length * 7.5 - 8} y={my - 13} width={e.label.length * 15 + 16} height={24} rx={3} className="dg-edge-label-bg" />
                  <text x={mx} y={my + 4} textAnchor="middle" className="dg-edge-label">
                    {e.label}
                  </text>
                </g>
              )}
            </g>
          );
        })}
        {ns.map((n) => {
          const p = pos.get(n.id)!;
          return (
            <g key={n.id}>
              <rect x={p.x - W / 2} y={p.y - H / 2} width={W} height={H} rx={6} className="dg-node" />
              <text x={p.x} y={n.label ? p.y - 4 : p.y + 8} textAnchor="middle" className="dg-node-id">
                {n.id}
              </text>
              {n.label && (
                <text x={p.x} y={p.y + 19} textAnchor="middle" className="dg-node-label">
                  {n.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </Frame>
  );
}

/** 時系列。items は「時点:できごと」を「,」で並べる */
export function Timeline({ title, items, note }: { title?: string; items: string; note?: string }) {
  const its = split(items).map(pair);
  return (
    <Frame title={title} note={note}>
      <ol className="timeline">
        {its.map(([when, what], i) => (
          <li key={i}>
            <span className="timeline-when">{when}</span>
            <span className="timeline-what">
              {lines(what).map((l, j) => (
                <span key={j}>{l}</span>
              ))}
            </span>
          </li>
        ))}
      </ol>
    </Frame>
  );
}

/** 流れ図。steps を「,」で並べる。「見出し:説明」の形も使える */
export function Flow({ title, steps, note }: { title?: string; steps: string; note?: string }) {
  const ss = split(steps).map(pair);
  return (
    <Frame title={title} note={note}>
      <ol className="flow">
        {ss.map(([head, body], i) => (
          <li key={i} className="flow-step">
            <b>{head}</b>
            {body &&
              lines(body).map((l, j) => (
                <span key={j} className="flow-sub">
                  {l}
                </span>
              ))}
          </li>
        ))}
      </ol>
    </Frame>
  );
}

/** 二つの立場や制度の比較。left / right の中は「／」で行を分ける */
export function Compare({ title, heads, left, right, note }: { title?: string; heads: string; left: string; right: string; note?: string }) {
  const [h1, h2] = split(heads);
  return (
    <Frame title={title} note={note}>
      <div className="compare">
        <div className="compare-col">
          <div className="compare-head">{h1}</div>
          <ul>
            {lines(left).map((l, i) => (
              <li key={i}>{l}</li>
            ))}
          </ul>
        </div>
        <div className="compare-vs" aria-hidden="true">
          VS
        </div>
        <div className="compare-col">
          <div className="compare-head">{h2}</div>
          <ul>
            {lines(right).map((l, i) => (
              <li key={i}>{l}</li>
            ))}
          </ul>
        </div>
      </div>
    </Frame>
  );
}
