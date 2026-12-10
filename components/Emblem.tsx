// 法廷らしさを出す小さな紋章（天秤）。装飾なので読み上げない。
export function ScalesEmblem({ size = 34 }: { size?: number }) {
  return (
    <svg className="emblem" width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" shapeRendering="crispEdges">
      <circle cx="16" cy="16" r="15" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <rect x="15" y="6" width="2" height="18" fill="currentColor" />
      <rect x="7" y="9" width="18" height="2" fill="currentColor" />
      <rect x="11" y="24" width="10" height="2" fill="currentColor" />
      <path d="M8 11 L5 18 H11 Z M24 11 L21 18 H27 Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M4.5 18 Q8 21 11.5 18 Z M20.5 18 Q24 21 27.5 18 Z" fill="currentColor" />
      <circle cx="16" cy="6" r="1.6" fill="currentColor" />
    </svg>
  );
}
