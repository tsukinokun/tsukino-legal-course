// 判例カード（com）。書き方は cases.ts の説明を参照。
import type { CaseCardData } from "./cases";

export const CASES_COM: CaseCardData[] = [
  {
    id: "yawata",
    name: "八幡製鉄政治献金事件",
    court: "最高裁判所 大法廷",
    date: "昭和45年6月24日",
    reporter: "民集24巻6号625頁",
    field: "会社法・憲法（法人の人権）",
    holding: "会社の権利能力の範囲は定款の目的自体に限られず、目的遂行に必要な行為も含む。会社による政治資金の寄附も、客観的・抽象的に観察して会社の社会的役割を果たすためにされたものと認められる限り、目的の範囲内の行為であるとした。",
    rarity: 2,
  },
];
