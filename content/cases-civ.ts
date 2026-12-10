// 判例カード（民法）。書き方は cases.ts の説明を参照。
import type { CaseCardData } from "./cases";

export const CASES_CIV: CaseCardData[] = [
  {
    id: "hanshin-dentetsu",
    name: "阪神電鉄事件",
    court: "大審院",
    date: "昭和7年10月6日",
    field: "民法（胎児の権利能力）",
    holding: "胎児は生きて生まれたときにさかのぼって権利能力を取得する。胎児のうちに親族がした和解は胎児を拘束しないとした。",
    rarity: 1,
  },
];
