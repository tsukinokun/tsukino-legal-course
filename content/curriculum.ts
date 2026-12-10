// 講座全体の設計図。「部 → 科目 → 章 → レッスン」の4階層。
// slug を明示したレッスンだけが本文を持てる。本文 (content/lessons/<slug>.mdx) があるものが「公開中」になり、
// それ以外は目次に「準備中」として表示される。
// 公開したレッスンの slug は進捗の保存キーになるので、あとから変えないこと。
// 既存のレッスンはすべて slug を明示して固定してある。新しいレッスンも必ず slug を明示する（位置から作ると、差し込んだときに後ろがずれるため）。

export type LessonEntry = {
  slug: string;
  emoji: string;
  title: string;
  subtitle?: string;
};

export type ChapterEntry = {
  id: string;
  title: string;
  description: string;
  lessons: LessonEntry[];
};

export type SubjectEntry = {
  id: string;
  title: string;
  emoji: string;
  chapters: ChapterEntry[];
};

export type PartEntry = {
  id: string;
  no: number;
  title: string;
  description: string;
  subjects: SubjectEntry[];
};

type RawLesson = [emoji: string, title: string, subtitle?: string, slug?: string];
type RawChapter = { title: string; description: string; lessons: RawLesson[] };
type RawSubject = { id: string; title: string; emoji: string; chapters: RawChapter[] };

function subject(raw: RawSubject): SubjectEntry {
  return {
    id: raw.id,
    title: raw.title,
    emoji: raw.emoji,
    chapters: raw.chapters.map((c, ci) => ({
      id: `${raw.id}-${ci + 1}`,
      title: c.title,
      description: c.description,
      lessons: c.lessons.map(([emoji, title, subtitle, slug], li) => ({
        emoji,
        title,
        subtitle,
        slug: slug ?? `${raw.id}-${ci + 1}-${li + 1}`,
      })),
    })),
  };
}

export const PARTS: PartEntry[] = [
  {
    id: "intro",
    no: 0,
    title: "法学入門",
    description: "法律を学んだことがなくても大丈夫。条文と判例の読み方、考え方の型から始めます。",
    subjects: [
      subject({
        id: "intro",
        title: "法学入門",
        emoji: "🌱",
        chapters: [
          {
            title: "法のきほん",
            description: "そもそも法とは何か。どんな種類があって、どこに書いてあるのか。",
            lessons: [
              ["⚖️", "法とは何か", "ルールはたくさんあるのに、なぜ「法」だけ特別なの？", "what-is-law"],
              ["🏯", "法の種類", "憲法・法律・命令・条例。ルールにも上下関係がある。", "kinds-of-law"],
              ["📕", "六法の引き方", "分厚い六法も、住所がわかれば怖くない。", "roppo"],
            ],
          },
          {
            title: "条文と判例を読む",
            description: "法律家の基本動作。条文を分解し、判例を読み、結論を導く。",
            lessons: [
              ["🔧", "条文の読み方", "どんなとき（要件）に、どうなる（効果）。条文は「もし〜なら」の文。", "reading-articles"],
              ["🔤", "法令用語", "「又は」と「若しくは」は別もの。法律の言葉には決まりがある。", "legal-terms"],
              ["📚", "判例とは何か", "裁判所の判断が、なぜ次の事件のルールになるの？", "what-is-precedent"],
              ["🧩", "法的三段論法", "規範 → あてはめ → 結論。答案はすべてこの形。", "legal-syllogism"],
            ],
          },
          {
            title: "裁判と試験の地図",
            description: "裁判はどう進むのか。司法試験はどんな試験なのか。この講座の歩き方。",
            lessons: [
              ["🏛️", "裁判のしくみ", "民事・刑事・行政。三つの裁判と三審制。", "court-system"],
              ["🎓", "司法試験と予備試験", "ゴールの姿を知っておこう。科目、形式、受験資格。", "bar-exam"],
              ["🗺️", "この講座の歩き方", "300回以上の道のりを、迷わず進むために。", "how-to-use-course"],
            ],
          },
        ],
      }),
    ],
  },
  {
    id: "basics",
    no: 1,
    title: "基本7科目 入門",
    description: "司法試験の7科目それぞれの全体像。細かい論点の前に「地図」を手に入れます。",
    subjects: [
      subject({
        id: "con-intro",
        title: "憲法",
        emoji: "📜",
        chapters: [
          {
            title: "憲法の全体像",
            description: "憲法は国家を縛るルール。人権と統治の二本柱を見渡します。",
            lessons: [
              ["📜", "憲法とは何か", "憲法は国民ではなく、国家を縛るルール。", "constitutionalism"],
              ["🗽", "人権の全体像", "自由権・社会権・参政権。人権のカタログを眺める。", "human-rights-map"],
              ["🏛️", "統治の全体像", "国会・内閣・裁判所。権力を分けるしくみ。", "governance-map"],
              ["🔍", "違憲審査", "法律が憲法に反していたら、誰がどうやって止める？", "judicial-review"],
            ],
          },
          {
            title: "人権の入口",
            description: "誰が人権を持つのか。誰に対して主張できるのか。",
            lessons: [
              ["🌏", "人権の享有主体", "外国人や会社にも人権はある？", "rights-holders"],
              ["🤝", "私人間効力", "会社が社員の思想を理由に採用を断ったら、憲法違反？", "private-effect"],
            ],
          },
        ],
      }),
      subject({
        id: "civ-intro",
        title: "民法",
        emoji: "🏠",
        chapters: [
          {
            title: "民法の全体像",
            description: "私たちの生活のルール。財産と家族の法。",
            lessons: [
              ["🏠", "民法の全体像", "1050条の地図。パンデクテン方式とは", "civ-intro-1-1"],
              ["👤", "権利の主体と客体", "人・法人・物", "civ-intro-1-2"],
              ["✍️", "契約の一生", "成立・効力・履行・トラブル", "civ-intro-1-3"],
              ["🔑", "物権と債権", "「物に対する権利」と「人に対する権利」", "civ-intro-1-4"],
              ["👪", "家族と相続の入口", "婚姻・親子・相続の見取り図", "civ-intro-1-5"],
            ],
          },
        ],
      }),
      subject({
        id: "crim-intro",
        title: "刑法",
        emoji: "🚓",
        chapters: [
          {
            title: "刑法の全体像",
            description: "犯罪と刑罰のルール。何をしたら、どんな罰を受けるのか。",
            lessons: [
              ["🚓", "刑法の全体像", "総論と各論", "crim-intro-1-1"],
              ["🧱", "犯罪の成立要件", "構成要件・違法性・責任の三段階", "crim-intro-1-2"],
              ["⛓️", "刑罰の種類", "死刑・拘禁刑・罰金。2025年の改正も", "crim-intro-1-3"],
              ["🗂️", "主な犯罪の地図", "人・財産・社会・国家に対する罪", "crim-intro-1-4"],
            ],
          },
        ],
      }),
      subject({
        id: "com-intro",
        title: "商法（会社法）",
        emoji: "🏢",
        chapters: [
          {
            title: "会社法の全体像",
            description: "株式会社はどうやって動いているのか。",
            lessons: [
              ["🏢", "会社とは何か", "法人と有限責任", "com-intro-1-1"],
              ["📈", "株式会社のしくみ", "株主・取締役・監査役", "com-intro-1-2"],
              ["🧭", "機関の地図", "会社の規模で変わる機関設計", "com-intro-1-3"],
            ],
          },
        ],
      }),
      subject({
        id: "cp-intro",
        title: "民事訴訟法",
        emoji: "🧑‍⚖️",
        chapters: [
          {
            title: "民事訴訟法の全体像",
            description: "お金や権利をめぐる争いを、裁判所はどう解決するのか。",
            lessons: [
              ["🧑‍⚖️", "民事裁判の流れ", "訴えの提起から判決まで", "cp-intro-1-1"],
              ["📨", "訴えと判決", "何を求め、何が決まるのか", "cp-intro-1-2"],
              ["🎯", "三つの基本原則", "処分権主義・弁論主義・自由心証主義", "cp-intro-1-3"],
            ],
          },
        ],
      }),
      subject({
        id: "crp-intro",
        title: "刑事訴訟法",
        emoji: "🔦",
        chapters: [
          {
            title: "刑事訴訟法の全体像",
            description: "犯人を見つけ、裁くまでの手続。真実と人権のバランス。",
            lessons: [
              ["🔦", "刑事手続の流れ", "捜査・起訴・公判・判決", "crp-intro-1-1"],
              ["🛡️", "捜査と人権", "強制処分と令状主義", "crp-intro-1-2"],
              ["🧾", "証拠のルール", "何が証拠になり、何がならないのか", "crp-intro-1-3"],
            ],
          },
        ],
      }),
      subject({
        id: "adm-intro",
        title: "行政法",
        emoji: "🏢",
        chapters: [
          {
            title: "行政法の全体像",
            description: "「行政法」という法律はない。行政と私たちの関係をまとめて学ぶ。",
            lessons: [
              ["📋", "行政法とは何か", "法律による行政の原理", "adm-intro-1-1"],
              ["🧰", "行政の行為形式", "処分・立法・指導・契約", "adm-intro-1-2"],
              ["🆘", "行政救済の地図", "不服申立て・行政訴訟・国家賠償", "adm-intro-1-3"],
            ],
          },
        ],
      }),
    ],
  },
  {
    id: "main",
    no: 2,
    title: "基本7科目 本編",
    description: "司法試験で問われる論点を一つずつ。条文・判例・規範をセットで身につけます。",
    subjects: [
      subject({
        id: "con",
        title: "憲法",
        emoji: "📜",
        chapters: [
          {
            title: "人権総論",
            description: "人権の限界と、違憲かどうかを判断する道具。",
            lessons: [
              ["⚖️", "公共の福祉と人権の限界", undefined, "con-1-1"],
              ["📏", "違憲審査基準論", "二重の基準と三段階審査", "con-1-2"],
              ["🏫", "特別な法律関係", "公務員・在監者の人権", "con-1-3"],
              ["🌏", "人権の享有主体", "外国人・法人の人権", "con-jinken-kyouyuu"],
              ["🏢", "私人間効力", "会社の中でも憲法は効くか", "con-shijinkan"],
            ],
          },
          {
            title: "包括的基本権と平等",
            description: "13条と14条。新しい人権と、差別の禁止。",
            lessons: [
              ["🌈", "幸福追求権と新しい人権", undefined, "con-2-1"],
              ["🕶️", "プライバシー権", undefined, "con-2-2"],
              ["🧭", "自己決定権", undefined, "con-2-3"],
              ["⚖️", "法の下の平等①", "平等の意味と審査の枠組み", "con-2-4"],
              ["⚖️", "法の下の平等②", "重要判例を読む", "con-2-5"],
            ],
          },
          {
            title: "精神的自由",
            description: "心と表現の自由。民主主義を支える権利。",
            lessons: [
              ["💭", "思想・良心の自由", undefined, "con-3-1"],
              ["⛩️", "信教の自由", undefined, "con-3-2"],
              ["🧱", "政教分離", undefined, "con-3-3"],
              ["📣", "表現の自由の意義", undefined, "con-3-4"],
              ["🚫", "事前抑制と検閲", undefined, "con-3-5"],
              ["🔎", "明確性の理論と過度の広汎性", undefined, "con-3-6"],
              ["🗞️", "内容規制と内容中立規制", undefined, "con-3-7"],
              ["🗣️", "名誉・プライバシーと表現", undefined, "con-3-8"],
              ["👥", "集会・結社の自由", undefined, "con-3-9"],
              ["📰", "報道の自由と取材の自由", undefined, "con-3-10"],
              ["🎓", "学問の自由と大学の自治", undefined, "con-3-11"],
            ],
          },
          {
            title: "経済的自由と人身の自由",
            description: "職業と財産、そして刑事手続の保障。",
            lessons: [
              ["💼", "職業選択の自由", undefined, "con-4-1"],
              ["✈️", "居住・移転の自由", "引っ越しと海外渡航", "con-kyojuu"],
              ["🏦", "財産権と損失補償", undefined, "con-4-2"],
              ["⛓️", "適正手続（31条）", undefined, "con-4-3"],
              ["📄", "令状主義と刑事手続上の権利", undefined, "con-4-4"],
            ],
          },
          {
            title: "社会権・参政権・国務請求権",
            description: "国家に何かを求める権利と、政治に参加する権利。",
            lessons: [
              ["🍚", "生存権", undefined, "con-5-1"],
              ["📚", "教育を受ける権利", undefined, "con-5-2"],
              ["✊", "労働基本権", undefined, "con-5-3"],
              ["🗳️", "選挙権と議員定数不均衡", undefined, "con-5-4"],
              ["🗳️", "選挙運動の規制", "戸別訪問の禁止は合憲か", "con-senkyo-undou"],
              ["💴", "国家賠償請求権・刑事補償請求権", undefined, "con-5-5"],
            ],
          },
          {
            title: "統治",
            description: "権力分立のしくみを条文と判例で。",
            lessons: [
              ["🏛️", "国会", undefined, "con-6-1"],
              ["🔍", "国政調査権と内閣", "議院の調査と内閣の責任", "con-kokusei-chousa"],
              ["🏢", "内閣", undefined, "con-6-2"],
              ["⚖️", "司法権とその限界", undefined, "con-6-3"],
              ["👨‍⚖️", "司法権の独立と裁判の公開", "裁判官の独立・法廷でのメモ", "con-saibankan"],
              ["🔍", "違憲審査の方法と効果", undefined, "con-6-4"],
              ["🏘️", "地方自治", undefined, "con-6-5"],
              ["💰", "財政", undefined, "con-6-6"],
            ],
          },
        ],
      }),
      subject({
        id: "adm",
        title: "行政法",
        emoji: "🏢",
        chapters: [
          {
            title: "行政作用法",
            description: "行政がどんな手段で、どんなルールのもとで動くのか。",
            lessons: [
              ["📋", "法律による行政の原理", undefined, "adm-1-1"],
              ["🤝", "行政と民法", "信義則・登記・時効は行政にも及ぶか", "adm-kouhou-shihou"],
              ["🏗️", "行政組織の基本", undefined, "adm-1-2"],
              ["📑", "行政行為の種類", undefined, "adm-1-3"],
              ["🛡️", "公定力と不可争力", undefined, "adm-1-4"],
              ["⚠️", "行政行為の瑕疵", undefined, "adm-1-5"],
              ["↩️", "職権取消しと撤回", undefined, "adm-1-6"],
              ["🎛️", "行政裁量", undefined, "adm-1-7"],
              ["📜", "行政立法", undefined, "adm-1-8"],
              ["💬", "行政指導", undefined, "adm-1-9"],
              ["🤝", "行政契約と行政計画", undefined, "adm-1-10"],
              ["🔍", "行政調査", undefined, "adm-1-11"],
              ["⚙️", "行政上の義務履行確保", undefined, "adm-1-12"],
              ["📢", "公表と行政上の制裁", "課徴金・加算税・氏名の公表", "adm-kouhyou"],
              ["📮", "行政手続法①", "申請に対する処分", "adm-1-13"],
              ["📮", "行政手続法②", "不利益処分", "adm-1-14"],
              ["📂", "情報公開と個人情報保護", undefined, "adm-1-15"],
            ],
          },
          {
            title: "行政救済法",
            description: "行政に対して、どう争うのか。答案の中心になる分野。",
            lessons: [
              ["📨", "行政不服審査", undefined, "adm-2-1"],
              ["🗺️", "行政事件訴訟の全体像", undefined, "adm-2-2"],
              ["🎯", "処分性①", "定式と基本判例", "adm-2-3"],
              ["🎯", "処分性②", "拡大の流れ", "adm-2-4"],
              ["🙋", "原告適格①", "法律上の利益", "adm-2-5"],
              ["🙋", "原告適格②", "9条2項の使い方", "adm-2-6"],
              ["⏳", "狭義の訴えの利益", undefined, "adm-2-7"],
              ["⏰", "被告・出訴期間・教示", "訴えを起こす前の確認事項", "adm-shusso-kikan"],
              ["🧑‍⚖️", "取消訴訟の審理と判決", undefined, "adm-2-8"],
              ["⏸️", "執行停止と仮の救済", undefined, "adm-2-9"],
              ["❌", "無効等確認訴訟", undefined, "adm-2-10"],
              ["📢", "不作為の違法確認と義務付け訴訟", undefined, "adm-2-11"],
              ["✋", "差止訴訟", undefined, "adm-2-12"],
              ["🧾", "当事者訴訟", undefined, "adm-2-13"],
              ["🏛️", "住民訴訟", "税金の使い方を住民が正す", "adm-juumin-sosyou"],
              ["🗾", "国と地方の関係", "自治事務・法定受託事務・関与", "adm-chihou-jichi"],
              ["💴", "国家賠償法1条", undefined, "adm-2-14"],
              ["🧑‍⚖️", "国家賠償の応用", "公務員個人の責任・立法と裁判", "adm-kokubai-ouyou"],
              ["🛣️", "国家賠償法2条", undefined, "adm-2-15"],
              ["🏦", "損失補償", undefined, "adm-2-16"],
            ],
          },
        ],
      }),
      subject({
        id: "civ",
        title: "民法",
        emoji: "🏠",
        chapters: [
          {
            title: "総則",
            description: "民法全体に共通するルール。意思表示と代理が山場。",
            lessons: [
              ["👶", "権利能力・意思能力・行為能力", undefined, "civ-1-1"],
              ["🕊️", "失踪宣告", "いなくなった人の財産と身分はどうなる？", "civ-shisso"],
              ["🏢", "法人と権利能力なき社団", "団体の財産と責任は誰のもの？", "civ-houjin"],
              ["🚫", "法律行為と公序良俗", undefined, "civ-1-2"],
              ["📮", "意思表示の到達", "手紙が届かなかったら、契約はどうなる？", "civ-touta"],
              ["🎭", "心裡留保と虚偽表示", undefined, "civ-1-3"],
              ["🪞", "94条2項類推適用", undefined, "civ-1-4"],
              ["❓", "錯誤", undefined, "civ-1-5"],
              ["🦊", "詐欺と強迫", undefined, "civ-1-6"],
              ["🔁", "無効と取消し", "追認・法定追認・原状回復", "civ-mukou-torikeshi"],
              ["⏳", "条件と期限", "「合格したらあげる」の法律関係", "civ-jouken-kigen"],
              ["🧑‍💼", "代理の基本", undefined, "civ-1-7"],
              ["👥", "復代理", "代理人が、さらに代理人を選んだら", "civ-fukudairi"],
              ["🙅", "無権代理", undefined, "civ-1-8"],
              ["🪪", "表見代理", undefined, "civ-1-9"],
              ["⏳", "取得時効", undefined, "civ-1-10"],
              ["⌛", "消滅時効", undefined, "civ-1-11"],
            ],
          },
          {
            title: "物権",
            description: "物に対する権利。登記をめぐる争いと担保物権。",
            lessons: [
              ["🔑", "物権変動と177条", undefined, "civ-2-1"],
              ["📝", "登記請求権と中間省略登記", "登記をそろえるための権利", "civ-touki-seikyu"],
              ["😈", "背信的悪意者", undefined, "civ-2-2"],
              ["🔁", "取消し・解除・時効と登記", undefined, "civ-2-3"],
              ["🛍️", "即時取得", undefined, "civ-2-4"],
              ["✋", "占有と占有訴権", undefined, "civ-2-5"],
              ["🛡️", "物権的請求権の相手方", "誰に「出ていけ」と言えるか", "civ-butsuteki-seikyu"],
              ["🏘️", "所有権と共有", undefined, "civ-2-6"],
              ["🧭", "共有の新ルール", "所在不明の共有者と管理の決定", "civ-kyouyu-kaisei"],
              ["🌳", "相隣関係", "お隣との境界のルール", "civ-sourin"],
              ["🧱", "付合と添付", "くっついた物は誰のもの？", "civ-fugou"],
              ["🛤️", "地上権と地役権", "他人の土地を使う物権", "civ-chijou-chieki"],
              ["🏦", "抵当権の効力", undefined, "civ-2-7"],
              ["⚔️", "抵当権侵害", "不法占拠者に抵当権者は何ができる？", "civ-teitou-shingai"],
              ["🏘️", "抵当権と賃借権", "競売で賃借人はどうなる？", "civ-teitou-chintai"],
              ["🔗", "共同抵当", "複数の不動産に抵当権を設定したら", "civ-kyoudou-teitou"],
              ["🔄", "根抵当権", "増えたり減ったりする債権の担保", "civ-netei"],
              ["🏗️", "法定地上権", undefined, "civ-2-8"],
              ["🔒", "留置権と先取特権", undefined, "civ-2-9"],
              ["📎", "譲渡担保と所有権留保", undefined, "civ-2-10"],
            ],
          },
          {
            title: "債権総論",
            description: "債権の効力と、債権を守り、移し、消す方法。",
            lessons: [
              ["🎯", "債権の目的", "特定物と種類物", "civ-3-1"],
              ["💥", "債務不履行", undefined, "civ-3-2"],
              ["🤝", "帰責事由と履行補助者", "手伝った人のミスは誰の責任？", "civ-rikou-hojosha"],
              ["📦", "弁済の提供と受領遅滞", "払おうとしたのに受け取ってもらえない", "civ-juryou-chitai"],
              ["🚫", "履行不能と代償請求権", "燃えてしまった家の保険金は？", "civ-rikou-funou"],
              ["📐", "損害賠償の範囲", undefined, "civ-3-3"],
              ["💴", "金銭債務と賠償額の予定", "お金の債務の特別ルール", "civ-kinsen-saimu"],
              ["✂️", "契約の解除", undefined, "civ-3-4"],
              ["🙋", "債権者代位権", undefined, "civ-3-5"],
              ["🚨", "詐害行為取消権", undefined, "civ-3-6"],
              ["👥", "多数当事者の債権債務", undefined, "civ-3-7"],
              ["🤝", "保証", undefined, "civ-3-8"],
              ["📤", "債権譲渡", undefined, "civ-3-9"],
              ["🧺", "将来債権の譲渡", "まだ生まれていない債権も売れる", "civ-shourai-saiken"],
              ["🏦", "譲渡制限特約と供託", "預貯金債権の特別ルール", "civ-joto-kyoutaku"],
              ["🔄", "債務引受と契約上の地位の移転", undefined, "civ-3-10"],
              ["💴", "弁済", undefined, "civ-3-11"],
              ["🧮", "弁済の充当と供託", "どの借金に充てたことになる？", "civ-bensai-juutou"],
              ["⚖️", "相殺", undefined, "civ-3-12"],
              ["🧹", "更改・免除・混同", "そのほかの債権の消え方", "civ-kousin-menjo"],
            ],
          },
          {
            title: "債権各論",
            description: "契約・事務管理・不当利得・不法行為。",
            lessons: [
              ["✍️", "契約の成立", undefined, "civ-4-1"],
              ["🎁", "第三者のためにする契約", "契約していない人が権利を得る", "civ-daisansha-keiyaku"],
              ["🔃", "同時履行の抗弁権と危険負担", undefined, "civ-4-2"],
              ["🛒", "売買と契約不適合責任", undefined, "civ-4-3"],
              ["💰", "手付", "手付を放棄すれば、やめられる？", "civ-tetsuke"],
              ["🎁", "贈与", undefined, "civ-4-4"],
              ["💵", "消費貸借", undefined, "civ-4-5"],
              ["🏠", "使用貸借", "タダで貸す契約", "civ-shiyou-taishaku"],
              ["🏠", "賃貸借①", "賃貸人と賃借人", "civ-4-6"],
              ["🏠", "賃貸借②", "転貸と賃借権の譲渡", "civ-4-7"],
              ["🏗️", "借地借家法① 借地", "建物のための土地の賃貸借", "civ-shakuchi"],
              ["🚪", "借地借家法② 借家", "建物の賃貸借と正当事由", "civ-shakuya"],
              ["📈", "サブリースと賃料増減額", "家賃は下げてもらえる？", "civ-sublease"],
              ["🔨", "請負", undefined, "civ-4-8"],
              ["📝", "委任", undefined, "civ-4-9"],
              ["🧳", "寄託と組合", "預ける契約、みんなで事業をする契約", "civ-kitaku-kumiai"],
              ["🕊️", "和解", "示談のあとで後遺症が出たら", "civ-wakai"],
              ["🧹", "事務管理", undefined, "civ-4-10"],
              ["💸", "不当利得", undefined, "civ-4-11"],
              ["🚜", "転用物訴権", "契約の相手以外に請求できる？", "civ-tenyobutsu"],
              ["⛔", "不法原因給付", "不法なお金は取り戻せない", "civ-fuhou-genin"],
              ["💢", "不法行為の要件", undefined, "civ-4-12"],
              ["👦", "責任能力と監督者責任", "子どもが事故を起こしたら", "civ-sekinin-nouryoku"],
              ["🏭", "使用者責任と特殊な不法行為", undefined, "civ-4-13"],
              ["🏚️", "工作物責任と製造物責任", "ブロック塀が倒れた、製品が壊れた", "civ-kousakubutsu"],
              ["📰", "名誉・プライバシーと差止め", "人格権の救済", "civ-meiyo"],
              ["👫", "共同不法行為", undefined, "civ-4-14"],
              ["📏", "損害賠償と過失相殺", undefined, "civ-4-15"],
              ["🕯️", "生命侵害と損害賠償", "亡くなった人の損害は誰が請求する？", "civ-seimei-shingai"],
              ["🧬", "素因減額", "被害者の持病や体質は考慮される？", "civ-soin-gengaku"],
              ["⌛", "不法行為の消滅時効", "いつまで請求できる？", "civ-fuho-jikou"],
            ],
          },
          {
            title: "家族法",
            description: "婚姻・親子・相続。短答で問われやすい分野。",
            lessons: [
              ["💍", "婚姻と離婚", undefined, "civ-5-1"],
              ["💍", "婚約と内縁", "届出をしていない夫婦", "civ-naien"],
              ["🏦", "夫婦財産制と財産分与", "夫婦の財産は誰のもの？", "civ-fufu-zaisan"],
              ["👶", "親子", undefined, "civ-5-2"],
              ["👪", "親権と子の監護", "共同親権・養育費・親子交流", "civ-shinken"],
              ["🧒", "普通養子と特別養子", "法律上の親子をつくる制度", "civ-youshi"],
              ["🧓", "成年後見と任意後見", "判断能力が衰えた人を支える", "civ-kouken"],
              ["🧬", "相続人と相続分", undefined, "civ-5-3"],
              ["📦", "相続財産の範囲", "保険金・預金・お墓は相続される？", "civ-souzoku-zaisan"],
              ["💸", "相続と債務", "借金も相続する？ 限定承認", "civ-souzoku-saimu"],
              ["🏚️", "相続人の不存在", "相続人がいないとき", "civ-souzokunin-fuzai"],
              ["🧺", "遺産分割", undefined, "civ-5-4"],
              ["📜", "遺言と遺留分", undefined, "civ-5-5"],
              ["📜", "遺贈と遺言執行者", "遺言を実現するしくみ", "civ-izou"],
              ["🧮", "遺留分侵害額の計算", "具体的な数字で計算してみる", "civ-iryubun-keisan"],
            ],
          },
        ],
      }),
      subject({
        id: "crim",
        title: "刑法",
        emoji: "🚓",
        chapters: [
          {
            title: "総論①　構成要件",
            description: "犯罪の型にあてはまるか。行為・因果関係・故意。",
            lessons: [
              ["📏", "罪刑法定主義", undefined, "crim-1-1"],
              ["🧱", "構成要件とは", undefined, "crim-1-2"],
              ["🙈", "実行行為と不作為犯", undefined, "crim-1-3"],
              ["🔗", "因果関係", undefined, "crim-1-4"],
              ["🎯", "故意", undefined, "crim-1-5"],
              ["🔀", "事実の錯誤", undefined, "crim-1-6"],
              ["⚠️", "過失犯", undefined, "crim-1-7"],
              ["💥", "結果的加重犯", "傷害のつもりが死なせてしまったら", "crim-kekka-kajuu"],
            ],
          },
          {
            title: "総論②　違法性と責任",
            description: "型にあてはまっても、許される場合・責められない場合。",
            lessons: [
              ["⚖️", "違法性の本質", undefined, "crim-2-1"],
              ["🛡️", "正当防衛", undefined, "crim-2-2"],
              ["🌀", "過剰防衛と誤想防衛", undefined, "crim-2-3"],
              ["🚑", "緊急避難", undefined, "crim-2-4"],
              ["🙆", "被害者の同意", undefined, "crim-2-5"],
              ["🧠", "責任能力", undefined, "crim-2-6"],
              ["🍶", "原因において自由な行為", undefined, "crim-2-7"],
              ["📖", "違法性の意識", undefined, "crim-2-8"],
            ],
          },
          {
            title: "総論③　未遂と共犯",
            description: "結果が起きなかったとき、複数人が関わったとき。",
            lessons: [
              ["🏃", "未遂犯", undefined, "crim-3-1"],
              ["🧪", "不能犯", undefined, "crim-3-2"],
              ["✋", "中止犯", undefined, "crim-3-3"],
              ["🤝", "共同正犯", undefined, "crim-3-4"],
              ["🚶", "承継的共犯", "途中から加わった人の責任", "crim-shoukei-kyouhan"],
              ["🗣️", "共謀共同正犯", undefined, "crim-3-5"],
              ["🎤", "教唆犯と幇助犯", undefined, "crim-3-6"],
              ["🙊", "不作為による共犯", "止めなかった人は共犯か", "crim-fusakui-kyouhan"],
              ["🪪", "共犯と身分", undefined, "crim-3-7"],
              ["🛡️", "共犯と正当防衛", "一人だけ過剰防衛になったら", "crim-kyouhan-bouei"],
              ["🚪", "共犯の錯誤と共犯からの離脱", undefined, "crim-3-8"],
              ["🔢", "罪数", undefined, "crim-3-9"],
            ],
          },
          {
            title: "各論",
            description: "個々の犯罪の成立要件。財産犯が最重要。",
            lessons: [
              ["🩹", "殺人罪と傷害罪", undefined, "crim-4-1"],
              ["🚗", "自動車運転死傷処罰法", "危険運転とあおり運転", "crim-kiken-unten"],
              ["😨", "脅迫罪と強要罪", "害悪の告知", "crim-kyouhaku"],
              ["⛓️", "逮捕・監禁罪", "移動の自由を奪う罪", "crim-taiho-kankin"],
              ["🧸", "略取・誘拐罪", "親が子を連れ去ったら", "crim-ryakushu"],
              ["🚫", "性的自由に対する罪", "2023年改正の不同意性交等罪", "crim-sei-hanzai"],
              ["🧳", "遺棄罪", undefined, "crim-4-2"],
              ["🚪", "住居侵入罪", undefined, "crim-4-3"],
              ["🗯️", "名誉毀損罪", undefined, "crim-4-4"],
              ["🏪", "業務妨害罪", undefined, "crim-4-5"],
              ["👜", "窃盗罪と占有", undefined, "crim-4-6"],
              ["💡", "不法領得の意思", undefined, "crim-4-7"],
              ["🏠", "窃盗の周辺", "既遂時期・不動産侵奪・親族相盗例", "crim-settou-shuhen"],
              ["🔪", "強盗罪", undefined, "crim-4-8"],
              ["🏃", "事後強盗罪と強盗致死傷罪", undefined, "crim-4-9"],
              ["🦊", "詐欺罪", undefined, "crim-4-10"],
              ["💳", "詐欺罪の応用", "誤振込・クレジットカード・キセル", "crim-sagi-ouyou"],
              ["🖥️", "電子計算機使用詐欺罪", "機械をだましたら", "crim-denshi-sagi"],
              ["😠", "恐喝罪", undefined, "crim-4-11"],
              ["🧾", "横領罪", undefined, "crim-4-12"],
              ["🤫", "背任罪", undefined, "crim-4-13"],
              ["📦", "盗品等関与罪", undefined, "crim-4-14"],
              ["🔨", "毀棄・隠匿罪", "壊す・汚す・隠す", "crim-kiki"],
              ["🔥", "放火罪", undefined, "crim-4-15"],
              ["🚃", "往来を妨害する罪", "電車や船の安全", "crim-ourai"],
              ["🖋️", "文書偽造罪", undefined, "crim-4-16"],
              ["🪙", "通貨偽造・有価証券偽造", "お金とカードの偽造", "crim-tsuuka"],
              ["💾", "サイバー犯罪", "ウイルス作成と不正アクセス", "crim-cyber"],
              ["👮", "公務執行妨害罪", undefined, "crim-4-17"],
              ["🫥", "犯人蔵匿罪と証拠隠滅罪", undefined, "crim-4-18"],
              ["🗣️", "偽証罪と虚偽告訴罪", "司法の作用を害する罪", "crim-gishou"],
              ["💰", "賄賂罪", undefined, "crim-4-19"],
            ],
          },
        ],
      }),
      subject({
        id: "com",
        title: "商法（会社法）",
        emoji: "🏢",
        chapters: [
          {
            title: "株式と資金調達",
            description: "株式のしくみと、会社がお金を集める方法。",
            lessons: [
              ["🏗️", "会社の設立", undefined, "com-1-1"],
              ["🎭", "法人格否認の法理", "会社の陰に隠れた人の責任", "com-houjinkaku-hinin"],
              ["📈", "株式と株主平等原則", undefined, "com-1-2"],
              ["🔁", "株式の譲渡と制限", undefined, "com-1-3"],
              ["💹", "募集株式の発行", undefined, "com-1-4"],
              ["🎟️", "新株予約権", undefined, "com-1-5"],
              ["📜", "社債", "会社が借金をする方法", "com-shasai"],
            ],
          },
          {
            title: "機関",
            description: "会社を動かす人たちと、その責任。論文の中心。",
            lessons: [
              ["🧭", "機関設計", undefined, "com-2-1"],
              ["🗳️", "株主総会", undefined, "com-2-2"],
              ["⚠️", "株主総会決議の瑕疵", undefined, "com-2-3"],
              ["👔", "取締役と取締役会", undefined, "com-2-4"],
              ["🪪", "代表取締役と表見代表取締役", undefined, "com-2-5"],
              ["🔀", "利益相反取引と競業取引", undefined, "com-2-6"],
              ["💥", "取締役の会社に対する責任", undefined, "com-2-7"],
              ["🧍", "取締役の第三者に対する責任", undefined, "com-2-8"],
              ["📣", "株主代表訴訟", undefined, "com-2-9"],
              ["🔎", "監査役と委員会型の会社", undefined, "com-2-10"],
            ],
          },
          {
            title: "計算・組織再編・商法総則",
            description: "配当、合併、そして会社法以外の商法。",
            lessons: [
              ["💴", "計算と剰余金の配当", undefined, "com-3-1"],
              ["🧬", "組織再編", undefined, "com-3-2"],
              ["💸", "キャッシュ・アウト", "少数株主を締め出す方法", "com-cash-out"],
              ["✂️", "会社分割と債権者保護", "詐害的会社分割", "com-kaisha-bunkatsu"],
              ["🚚", "事業譲渡", undefined, "com-3-3"],
              ["👥", "持分会社", "合名会社・合資会社・合同会社", "com-mochibun"],
              ["🏪", "商法総則と商行為", undefined, "com-3-4"],
              ["🧾", "手形・小切手の基礎", undefined, "com-3-5"],
            ],
          },
        ],
      }),
      subject({
        id: "cp",
        title: "民事訴訟法",
        emoji: "🧑‍⚖️",
        chapters: [
          {
            title: "訴訟の開始",
            description: "誰が、どこに、何を求めて訴えるのか。",
            lessons: [
              ["📨", "訴えの提起", undefined, "cp-1-1"],
              ["🗺️", "管轄", undefined, "cp-1-2"],
              ["🪪", "当事者の確定", "訴状に書かれた人と本当の当事者", "cp-tojisha-kakutei"],
              ["👤", "当事者能力と当事者適格", undefined, "cp-1-3"],
              ["🎒", "訴訟担当", "他人の権利について訴訟をする", "cp-soshou-tanto"],
              ["🧑‍💼", "訴訟能力と代理", undefined, "cp-1-4"],
              ["🎯", "訴訟物", undefined, "cp-1-5"],
              ["🙋", "訴えの利益と確認の利益", undefined, "cp-1-6"],
              ["👯", "重複訴訟の禁止", undefined, "cp-1-7"],
            ],
          },
          {
            title: "審理",
            description: "裁判所と当事者の役割分担。",
            lessons: [
              ["🎛️", "処分権主義", undefined, "cp-2-1"],
              ["🗣️", "弁論主義", undefined, "cp-2-2"],
              ["💡", "釈明権", undefined, "cp-2-3"],
              ["📅", "口頭弁論とその準備", undefined, "cp-2-4"],
              ["🧾", "証拠と証明責任", undefined, "cp-2-5"],
              ["📂", "文書提出命令", "相手が持っている証拠を出させる", "cp-bunsho-teishutsu"],
              ["🧠", "自由心証主義", undefined, "cp-2-6"],
              ["🙇", "裁判上の自白", undefined, "cp-2-7"],
            ],
          },
          {
            title: "訴訟の終了と判決の効力",
            description: "判決は何を、誰に対して確定させるのか。",
            lessons: [
              ["🤝", "和解・放棄・認諾・取下げ", undefined, "cp-3-1"],
              ["📜", "判決", undefined, "cp-3-2"],
              ["🔒", "既判力①", "客観的範囲", "cp-3-3"],
              ["🔒", "既判力②", "時的限界", "cp-3-4"],
              ["👥", "既判力の主観的範囲", undefined, "cp-3-5"],
              ["🧷", "争点効と信義則", undefined, "cp-3-6"],
            ],
          },
          {
            title: "複雑な訴訟と上訴",
            description: "請求や当事者が複数になるとき。",
            lessons: [
              ["➕", "複数請求訴訟", undefined, "cp-4-1"],
              ["👨‍👩‍👧", "共同訴訟", undefined, "cp-4-2"],
              ["🙌", "補助参加", undefined, "cp-4-3"],
              ["⚔️", "独立当事者参加", undefined, "cp-4-4"],
              ["🔄", "訴訟承継", undefined, "cp-4-5"],
              ["⬆️", "上訴と再審", undefined, "cp-4-6"],
            ],
          },
        ],
      }),
      subject({
        id: "crp",
        title: "刑事訴訟法",
        emoji: "🔦",
        chapters: [
          {
            title: "捜査",
            description: "どこまでの捜査が許されるのか。論文の最頻出分野。",
            lessons: [
              ["🔎", "捜査の端緒", undefined, "crp-1-1"],
              ["🛡️", "任意捜査と強制捜査", undefined, "crp-1-2"],
              ["🚶", "任意同行と取調べ", undefined, "crp-1-3"],
              ["🚨", "逮捕", undefined, "crp-1-4"],
              ["🔒", "勾留", undefined, "crp-1-5"],
              ["🔓", "保釈", "勾留中の被告人を釈放する", "crp-hoshaku"],
              ["🎭", "別件逮捕・勾留", undefined, "crp-1-6"],
              ["📦", "捜索・差押え", undefined, "crp-1-7"],
              ["🏃", "令状によらない捜索・差押え", undefined, "crp-1-8"],
              ["📡", "科学的捜査と GPS 捜査", undefined, "crp-1-9"],
              ["🧪", "強制採尿と身体の検査", "体の中の証拠を集める", "crp-kyousei-saiyou"],
              ["🧑‍⚖️", "被疑者の権利と弁護人", undefined, "crp-1-10"],
            ],
          },
          {
            title: "公訴と公判",
            description: "起訴から判決まで。訴因が中心。",
            lessons: [
              ["📄", "公訴の提起", undefined, "crp-2-1"],
              ["🤝", "合意制度と刑事免責", "いわゆる日本版司法取引", "crp-shihou-torihiki"],
              ["🎯", "訴因", undefined, "crp-2-2"],
              ["🔀", "訴因変更", undefined, "crp-2-3"],
              ["🏛️", "公判手続と裁判員制度", undefined, "crp-2-4"],
            ],
          },
          {
            title: "証拠法",
            description: "有罪を認定するための証拠のルール。",
            lessons: [
              ["🗺️", "証拠法の全体像", undefined, "crp-3-1"],
              ["🧩", "情況証拠による事実認定", "合理的な疑いとは", "crp-joukyou-shouko"],
              ["🚫", "違法収集証拠排除法則", undefined, "crp-3-2"],
              ["🙇", "自白法則", undefined, "crp-3-3"],
              ["➕", "補強法則", undefined, "crp-3-4"],
              ["👂", "伝聞法則", undefined, "crp-3-5"],
              ["📋", "伝聞例外①", "書面", "crp-3-6"],
              ["📋", "伝聞例外②", "供述", "crp-3-7"],
              ["🔁", "再伝聞", undefined, "crp-3-8"],
            ],
          },
          {
            title: "裁判",
            description: "判決の効力と上訴。",
            lessons: [
              ["🔒", "一事不再理", undefined, "crp-4-1"],
              ["⬆️", "上訴", undefined, "crp-4-2"],
            ],
          },
        ],
      }),
    ],
  },
  {
    id: "writing",
    no: 3,
    title: "答案の書き方",
    description: "知っていることを、点になる答案に変える技術。論文試験の型と事例演習。",
    subjects: [
      subject({
        id: "write",
        title: "論文の基礎",
        emoji: "✍️",
        chapters: [
          {
            title: "答案の型",
            description: "どの科目にも共通する書き方。",
            lessons: [
              ["🧩", "答案の基本形", "問題提起・規範・あてはめ・結論", "write-1-1"],
              ["🗂️", "答案構成のしかた", undefined, "write-1-2"],
              ["🔍", "問題文から論点を見つける", undefined, "write-1-3"],
              ["✏️", "あてはめで差をつける", undefined, "write-1-4"],
              ["⏱️", "時間配分と書く量", undefined, "write-1-5"],
            ],
          },
        ],
      }),
      subject({
        id: "write-sub",
        title: "科目別の答案",
        emoji: "📝",
        chapters: [
          {
            title: "公法系",
            description: "憲法と行政法の答案の型。",
            lessons: [
              ["📜", "憲法答案の型①", "権利の保障", "write-sub-1-1"],
              ["📜", "憲法答案の型②", "制約と正当化", "write-sub-1-2"],
              ["📜", "憲法の事例演習①", undefined, "write-sub-1-3"],
              ["📜", "憲法の事例演習②", undefined, "write-sub-1-4"],
              ["🏢", "行政法答案の型①", "訴訟選択と訴訟要件", "write-sub-1-5"],
              ["🏢", "行政法答案の型②", "本案（違法性）", "write-sub-1-6"],
              ["🏢", "行政法の事例演習①", undefined, "write-sub-1-7"],
              ["🏢", "行政法の事例演習②", undefined, "write-sub-1-8"],
            ],
          },
          {
            title: "民事系",
            description: "民法・会社法・民事訴訟法の答案。",
            lessons: [
              ["🏠", "民法答案の型", "請求から考える", "write-sub-2-1"],
              ["🏠", "要件事実の基礎", undefined, "write-sub-2-2"],
              ["🏠", "民法の事例演習①", undefined, "write-sub-2-3"],
              ["🏠", "民法の事例演習②", undefined, "write-sub-2-4"],
              ["🏠", "民法の事例演習③", undefined, "write-sub-2-5"],
              ["🏢", "会社法答案の型", undefined, "write-sub-2-6"],
              ["🏢", "会社法の事例演習①", undefined, "write-sub-2-7"],
              ["🏢", "会社法の事例演習②", undefined, "write-sub-2-8"],
              ["🧑‍⚖️", "民事訴訟法答案の型", undefined, "write-sub-2-9"],
              ["🧑‍⚖️", "民事訴訟法の事例演習①", undefined, "write-sub-2-10"],
              ["🧑‍⚖️", "民事訴訟法の事例演習②", undefined, "write-sub-2-11"],
            ],
          },
          {
            title: "刑事系",
            description: "刑法と刑事訴訟法の答案。",
            lessons: [
              ["🚓", "刑法答案の型", "犯罪の成立を順に検討する", "write-sub-3-1"],
              ["🚓", "刑法の事例演習①", undefined, "write-sub-3-2"],
              ["🚓", "刑法の事例演習②", undefined, "write-sub-3-3"],
              ["🚓", "刑法の事例演習③", undefined, "write-sub-3-4"],
              ["🔦", "刑事訴訟法答案の型", undefined, "write-sub-3-5"],
              ["🔦", "刑事訴訟法の事例演習①", undefined, "write-sub-3-6"],
              ["🔦", "刑事訴訟法の事例演習②", undefined, "write-sub-3-7"],
            ],
          },
          {
            title: "予備試験の実務基礎",
            description: "予備試験の法律実務基礎科目。",
            lessons: [
              ["🧾", "民事実務基礎", undefined, "write-sub-4-1"],
              ["🧾", "刑事実務基礎", undefined, "write-sub-4-2"],
              ["🧾", "法曹倫理", undefined, "write-sub-4-3"],
            ],
          },
        ],
      }),
    ],
  },
  {
    id: "tanto",
    no: 4,
    title: "短答と過去問",
    description: "短答式試験の解き方と、過去問を使った総復習。",
    subjects: [
      subject({
        id: "tanto",
        title: "短答式",
        emoji: "✅",
        chapters: [
          {
            title: "短答の解き方",
            description: "知識を正確に、速く引き出す。",
            lessons: [
              ["✅", "短答式試験の全体像", undefined, "tanto-1-1"],
              ["🧠", "条文知識の固め方", undefined, "tanto-1-2"],
              ["📚", "判例知識の固め方", undefined, "tanto-1-3"],
              ["⏱️", "時間配分と見直し", undefined, "tanto-1-4"],
            ],
          },
          {
            title: "科目別の過去問演習",
            description: "憲法・民法・刑法の過去問を分野ごとに。",
            lessons: [
              ["📜", "憲法の過去問演習①", "人権", "tanto-2-1"],
              ["📜", "憲法の過去問演習②", "統治", "tanto-2-2"],
              ["🏠", "民法の過去問演習①", "総則・物権", "tanto-2-3"],
              ["🏠", "民法の過去問演習②", "債権", "tanto-2-4"],
              ["🏠", "民法の過去問演習③", "家族法", "tanto-2-5"],
              ["🚓", "刑法の過去問演習①", "総論", "tanto-2-6"],
              ["🚓", "刑法の過去問演習②", "各論", "tanto-2-7"],
            ],
          },
        ],
      }),
      subject({
        id: "kakomon",
        title: "論文過去問",
        emoji: "📂",
        chapters: [
          {
            title: "論文過去問の分析",
            description: "出題の傾向をつかみ、合格答案の水準を知る。",
            lessons: [
              ["📂", "出題趣旨と採点実感の読み方", undefined, "kakomon-1-1"],
              ["📊", "公法系の過去問分析", undefined, "kakomon-1-2"],
              ["📊", "民事系の過去問分析", undefined, "kakomon-1-3"],
              ["📊", "刑事系の過去問分析", undefined, "kakomon-1-4"],
            ],
          },
        ],
      }),
    ],
  },
  {
    id: "elective",
    no: 5,
    title: "選択科目",
    description: "8科目から1つを選びます。まずは受験者の多い労働法から。",
    subjects: [
      subject({
        id: "labor",
        title: "労働法",
        emoji: "👷",
        chapters: [
          {
            title: "個別的労働関係法",
            description: "会社と働く人ひとりひとりの関係。",
            lessons: [
              ["👷", "労働法の全体像", undefined, "labor-1-1"],
              ["🙋", "労働者と使用者", undefined, "labor-1-2"],
              ["📄", "労働契約の成立と採用内定", undefined, "labor-1-3"],
              ["📘", "就業規則", undefined, "labor-1-4"],
              ["🔁", "配転・出向・転籍", undefined, "labor-1-5"],
              ["💴", "賃金", undefined, "labor-1-6"],
              ["⏰", "労働時間・休憩・休日", undefined, "labor-1-7"],
              ["🏖️", "年次有給休暇", undefined, "labor-1-8"],
              ["⚖️", "懲戒", undefined, "labor-1-9"],
              ["🚪", "解雇", undefined, "labor-1-10"],
              ["⏳", "有期労働契約と雇止め", undefined, "labor-1-11"],
              ["🧑‍🤝‍🧑", "非正規雇用と均衡・均等待遇", undefined, "labor-1-12"],
              ["🚫", "ハラスメントと安全配慮義務", undefined, "labor-1-13"],
            ],
          },
          {
            title: "集団的労使関係法",
            description: "労働組合と会社の関係。",
            lessons: [
              ["✊", "労働組合", undefined, "labor-2-1"],
              ["🤝", "団体交渉", undefined, "labor-2-2"],
              ["📃", "労働協約", undefined, "labor-2-3"],
              ["📢", "争議行為", undefined, "labor-2-4"],
              ["🚨", "不当労働行為①", "類型", "labor-2-5"],
              ["🚨", "不当労働行為②", "救済", "labor-2-6"],
            ],
          },
        ],
      }),
      subject({
        id: "elective-others",
        title: "そのほかの選択科目",
        emoji: "🧭",
        chapters: [
          {
            title: "選択科目の選び方",
            description: "倒産法・租税法・経済法・知的財産法・環境法・国際関係法（公法系・私法系）。",
            lessons: [["🧭", "選択科目の選び方", "8科目の特徴と比べ方", "elective-others-1-1"]],
          },
        ],
      }),
    ],
  },
  {
    id: "final",
    no: 6,
    title: "総仕上げ",
    description: "本番で力を出し切るために。",
    subjects: [
      subject({
        id: "final",
        title: "総仕上げ",
        emoji: "🏁",
        chapters: [
          {
            title: "合格への最終調整",
            description: "計画・復習・本番の戦略。",
            lessons: [
              ["🗓️", "学習計画の立て直し", undefined, "final-1-1"],
              ["🔁", "総復習のしかた", undefined, "final-1-2"],
              ["🔥", "直前期の過ごし方", undefined, "final-1-3"],
              ["🏁", "本番の戦略", undefined, "final-1-4"],
              ["🎓", "合格のその先", "司法修習と法曹の仕事", "final-1-5"],
            ],
          },
        ],
      }),
    ],
  },
];

export type FlatLesson = LessonEntry & {
  number: number; // 講座全体での通し番号（第N回）
  part: PartEntry;
  subject: SubjectEntry;
  chapter: ChapterEntry;
  chapterNo: number; // 科目の中での章番号
  lessonNo: number; // 章の中での番号
};

export const ALL_LESSONS: FlatLesson[] = (() => {
  const out: FlatLesson[] = [];
  let n = 0;
  for (const part of PARTS) {
    for (const subject of part.subjects) {
      subject.chapters.forEach((chapter, ci) => {
        chapter.lessons.forEach((lesson, li) => {
          n += 1;
          out.push({ ...lesson, number: n, part, subject, chapter, chapterNo: ci + 1, lessonNo: li + 1 });
        });
      });
    }
  }
  return out;
})();

export function findLesson(slug: string): FlatLesson | undefined {
  return ALL_LESSONS.find((l) => l.slug === slug);
}
