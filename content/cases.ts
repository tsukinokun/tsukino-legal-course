// 判例カードのデータ。レッスンの frontmatter の `case:` からこの id を参照する。
// 事件名・裁判所・年月日・出典は判例集で確認できるものだけを書くこと。

import { CASES_CON } from "./cases-con";
import { CASES_ADM } from "./cases-adm";
import { CASES_CIV } from "./cases-civ";
import { CASES_CRIM } from "./cases-crim";
import { CASES_COM } from "./cases-com";
import { CASES_CP } from "./cases-cp";
import { CASES_CRP } from "./cases-crp";
import { CASES_LABOR } from "./cases-labor";

export type CaseCardData = {
  id: string;
  name: string; // 事件名（通称）
  court: string; // 裁判所と法廷
  date: string; // 判決・決定の年月日（和暦）
  reporter?: string; // 判例集の出典（確かなときだけ書く）
  field: string; // 分野
  holding: string; // 判断の要旨（講座の言葉で短く）
  rarity: 1 | 2 | 3; // ★の数（試験での重要度）
};

const CASES_BASE: CaseCardData[] = [
  {
    id: "sonzokusatsu",
    name: "尊属殺重罰規定違憲判決",
    court: "最高裁判所 大法廷",
    date: "昭和48年4月4日",
    reporter: "刑集27巻3号265頁",
    field: "憲法14条",
    holding:
      "親など尊属を殺した場合を重く罰すること自体は直ちに不合理とはいえないが、刑法旧200条は法定刑が死刑と無期懲役に限られ重すぎるため、憲法14条1項に違反するとした。",
    rarity: 3,
  },
  {
    id: "tokushima-ordinance",
    name: "徳島市公安条例事件",
    court: "最高裁判所 大法廷",
    date: "昭和50年9月10日",
    reporter: "刑集29巻8号489頁",
    field: "憲法94条・31条",
    holding:
      "条例が法律に違反するかどうかは、対象事項と文言を比べるだけでなく、それぞれの趣旨・目的・内容・効果を比べ、両者の間に矛盾抵触があるかどうかで決めるべきだとした。",
    rarity: 3,
  },
  {
    id: "kanpo-promulgation",
    name: "官報による法令公布の時期",
    court: "最高裁判所 大法廷",
    date: "昭和33年10月15日",
    reporter: "刑集12巻14号3313頁",
    field: "法令の公布",
    holding:
      "法令の公布は官報で行われ、一般の人が官報を閲覧・購入しようと思えばできる状態になった最初の時点で公布されたものとした。",
    rarity: 1,
  },
  {
    id: "daigakuyu",
    name: "大学湯事件",
    court: "大審院",
    date: "大正14年11月28日",
    reporter: "民集4巻670頁",
    field: "民法709条",
    holding:
      "不法行為で保護されるのは厳密な意味の「権利」に限られず、法律上保護に値する利益（老舗の営業上の利益）の侵害でもよいとした。現在の709条の文言はこの考え方を取り入れている。",
    rarity: 2,
  },
  {
    id: "denki-settou",
    name: "電気窃盗事件",
    court: "大審院",
    date: "明治36年5月21日",
    reporter: "刑録9輯874頁",
    field: "刑法（窃盗罪）",
    holding:
      "管理可能な電気も窃盗罪の「物」にあたるとして、電気を盗んだ者に窃盗罪を認めた。のちの刑法は「電気は、財物とみなす」という規定を置いた（現行245条）。",
    rarity: 2,
  },
  {
    id: "zennorin",
    name: "全農林警職法事件",
    court: "最高裁判所 大法廷",
    date: "昭和48年4月25日",
    reporter: "刑集27巻4号547頁",
    field: "憲法28条",
    holding:
      "国家公務員の争議行為を一律に禁止する国家公務員法の規定を合憲とし、処罰の範囲を限定して解釈していたそれまでの判例（全司法仙台事件など）を変更した。",
    rarity: 2,
  },
  {
    id: "jehovah-transfusion",
    name: "エホバの証人輸血拒否事件",
    court: "最高裁判所 第三小法廷",
    date: "平成12年2月29日",
    reporter: "民集54巻2号582頁",
    field: "民法709条・人格権",
    holding:
      "宗教上の信念から輸血を拒む意思をはっきり示している患者について、輸血するかどうかを決める権利は人格権の一内容として尊重されなければならないとし、説明を怠った医師側の責任を認めた。",
    rarity: 2,
  },
  {
    id: "itamandara",
    name: "板まんだら事件",
    court: "最高裁判所 第三小法廷",
    date: "昭和56年4月7日",
    reporter: "民集35巻3号443頁",
    field: "裁判所法3条",
    holding:
      "寄付金の返還請求という形をとっていても、その前提として宗教上の教義や信仰の内容の判断が欠かせず、それが紛争の核心である場合は「法律上の争訟」にあたらないとした。",
    rarity: 3,
  },
  {
    id: "zenka-shoukai",
    name: "前科照会事件",
    court: "最高裁判所 第三小法廷",
    date: "昭和56年4月14日",
    reporter: "民集35巻3号620頁",
    field: "弁護士法23条の2・プライバシー",
    holding:
      "前科は人の名誉・信用に直接関わり、みだりに公開されない法律上の利益がある。弁護士会からの照会に漫然と応じて前科のすべてを報告した区長の行為は違法な公権力の行使にあたるとした。",
    rarity: 2,
  },
  {
    id: "kyoto-fugakuren",
    name: "京都府学連事件",
    court: "最高裁判所 大法廷",
    date: "昭和44年12月24日",
    reporter: "刑集23巻12号1625頁",
    field: "憲法13条",
    holding:
      "何人も、その承諾なしに、みだりにその容ぼう・姿態を撮影されない自由を有し、警察官が正当な理由なく撮影することは憲法13条の趣旨に反するとした。ただし本件の撮影は許されるとした。",
    rarity: 3,
  },
  {
    id: "sunagawa",
    name: "砂川事件",
    court: "最高裁判所 大法廷",
    date: "昭和34年12月16日",
    reporter: "刑集13巻13号3225頁",
    field: "憲法9条・81条",
    holding:
      "日米安全保障条約のように高度の政治性をもつものは、一見極めて明白に違憲無効と認められない限り、裁判所の司法審査の範囲外にあるとした。",
    rarity: 3,
  },
  {
    id: "keisatsu-yobitai",
    name: "警察予備隊違憲訴訟",
    court: "最高裁判所 大法廷",
    date: "昭和27年10月8日",
    reporter: "民集6巻9号783頁",
    field: "憲法81条",
    holding:
      "裁判所が違憲審査権を行使できるのは具体的な争訟事件がある場合に限られ、具体的な事件を離れて抽象的に法令の合憲性を判断することはできないとした（付随的審査制）。",
    rarity: 3,
  },
  {
    id: "mclean",
    name: "マクリーン事件",
    court: "最高裁判所 大法廷",
    date: "昭和53年10月4日",
    reporter: "民集32巻7号1223頁",
    field: "憲法（外国人の人権）",
    holding:
      "基本的人権の保障は、権利の性質上日本国民のみを対象とするものを除き、在留する外国人にも等しく及ぶ。ただしその保障は外国人在留制度の枠内で与えられるにすぎないとした。",
    rarity: 3,
  },
  {
    id: "mitsubishi-jushi",
    name: "三菱樹脂事件",
    court: "最高裁判所 大法廷",
    date: "昭和48年12月12日",
    reporter: "民集27巻11号1536頁",
    field: "憲法（私人間効力）",
    holding:
      "憲法の自由権の規定は国や公共団体と個人の関係を規律するもので、私人どうしの関係に直接適用されるものではない。私人間の人権侵害は民法1条・90条などの一般条項を通じて調整されるとした。",
    rarity: 3,
  },
];

export const CASES: CaseCardData[] = [
  ...CASES_BASE,
  ...CASES_CON,
  ...CASES_ADM,
  ...CASES_CIV,
  ...CASES_CRIM,
  ...CASES_COM,
  ...CASES_CP,
  ...CASES_CRP,
  ...CASES_LABOR,
];

export function findCase(id: string | undefined): CaseCardData | undefined {
  if (!id) return undefined;
  return CASES.find((c) => c.id === id);
}
