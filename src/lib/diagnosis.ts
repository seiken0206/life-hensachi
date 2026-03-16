import { Choice } from "./questions";

// characterはキャラSVGの種類（既存4種を8タイプで使い回し）
export type CharacterKey = "pioneer" | "guardian" | "explorer" | "dreamer";

export type DiagnosisType = {
  id: string;
  name: string;
  emoji: string;
  tagline: string;
  description: string;
  strengths: string[];
  growth: string[];
  comment: string;
  color: string;
  accentColor: string;
  bgGradient: string;
  character: CharacterKey;
};

export const diagnosisTypes: DiagnosisType[] = [
  {
    id: "PIONEER",
    name: "開拓者タイプ",
    emoji: "🚀",
    tagline: "未来を自分でつくる人",
    description:
      "あなたは挑戦と変化を愛するパイオニア。行動力と好奇心で常に新しいフィールドを開拓します。ゼロから何かを生み出す力があり、周囲を巻き込む熱量を持っています。",
    strengths: ["圧倒的な行動力", "変化への適応力", "人を動かすエネルギー"],
    growth: ["継続力・習慣化", "リスク管理のバランス感覚", "深く一点集中する力"],
    comment: "あなたはもう走り始めている。あとは「続ける仕組み」を手に入れるだけ。",
    color: "#FF6B35",
    accentColor: "#FFD700",
    bgGradient: "from-orange-900/40 via-red-900/30 to-yellow-900/20",
    character: "pioneer",
  },
  {
    id: "GUARDIAN",
    name: "守護者タイプ",
    emoji: "🛡️",
    tagline: "安定という最強の武器を持つ人",
    description:
      "あなたは安定と信頼を大切にするガーディアン。着実に積み上げる力があり、長期的な視点で人生を設計できます。周囲からの信頼も厚く、組織の柱になれる存在です。",
    strengths: ["高い継続力と安定感", "信頼される誠実さ", "長期的な計画力"],
    growth: ["小さな挑戦への一歩", "変化を楽しむマインド", "自己表現・発信力"],
    comment: "あなたの安定感は才能。あとは「小さな冒険」を習慣に加えるだけで爆発的に伸びる。",
    color: "#4ECDC4",
    accentColor: "#00D4FF",
    bgGradient: "from-teal-900/40 via-cyan-900/30 to-blue-900/20",
    character: "guardian",
  },
  {
    id: "EXPLORER",
    name: "探求者タイプ",
    emoji: "🔭",
    tagline: "知識と好奇心で世界を広げる人",
    description:
      "あなたは知的好奇心旺盛なエクスプローラー。学ぶことへの情熱があり、多角的な視点で物事を捉えます。行動と思考のバランスが良く、どんな環境でも成長できる力があります。",
    strengths: ["多角的な視点と洞察力", "学習習慣と知識の蓄積", "バランスの取れた判断力"],
    growth: ["アウトプット・発信の強化", "コミュニティ作り", "スピードを上げる決断力"],
    comment: "知識はもう十分にある。あとは「発信する勇気」が次のステージへの鍵。",
    color: "#A78BFA",
    accentColor: "#C4B5FD",
    bgGradient: "from-violet-900/40 via-purple-900/30 to-indigo-900/20",
    character: "explorer",
  },
  {
    id: "DREAMER",
    name: "夢想家タイプ",
    emoji: "✨",
    tagline: "大きな夢がエンジンになる人",
    description:
      "あなたは豊かな想像力と感受性を持つドリーマー。理想を高く持ち、そのビジョンで人を惹きつける力があります。まだエンジンがかかり始めたばかりですが、可能性は無限大です。",
    strengths: ["豊かな想像力とビジョン", "高い感受性と共感力", "理想を描く力"],
    growth: ["行動を小さく始める習慣", "毎日の積み上げルーティン", "信頼できる仲間づくり"],
    comment: "夢を持っているだけで、あなたはすでにスタートラインに立っている。最初の一歩を踏み出そう。",
    color: "#F472B6",
    accentColor: "#FB7185",
    bgGradient: "from-pink-900/40 via-rose-900/30 to-fuchsia-900/20",
    character: "dreamer",
  },
  {
    id: "STRATEGIST",
    name: "戦略家タイプ",
    emoji: "♟️",
    tagline: "勝ち筋を先読みして動く人",
    description:
      "あなたは思慮深い戦略家。行動の前に全体を俯瞰し、最短ルートを見極める力があります。感情に流されず、データと論理で物事を判断できる冷静さが最大の武器です。",
    strengths: ["先を読む構造的思考", "冷静な判断力と分析力", "効率的な資源配分"],
    growth: ["直感を信じる瞬発力", "感情表現とチームワーク", "計画より先に動く勇気"],
    comment: "あなたの設計図は完璧に近い。あとはそれを「実行する胆力」で完成させよう。",
    color: "#38BDF8",
    accentColor: "#7DD3FC",
    bgGradient: "from-sky-900/40 via-blue-900/30 to-cyan-900/20",
    character: "guardian",
  },
  {
    id: "EXECUTOR",
    name: "実行者タイプ",
    emoji: "⚡",
    tagline: "考えるより先に動ける人",
    description:
      "あなたは圧倒的な実行力を持つエグゼキューター。言葉より行動、計画より実践を重視します。どんな状況でも手を動かし続けられるエネルギーが、周囲との差を生み出しています。",
    strengths: ["実行の速さとタフネス", "現場で学ぶ適応力", "有言実行の信頼感"],
    growth: ["戦略的な目標設定", "長期的なビジョン構築", "立ち止まる内省の時間"],
    comment: "行動量はすでに十分。あとは「どこへ向かうか」を決めれば、あなたは止まらない。",
    color: "#F59E0B",
    accentColor: "#FCD34D",
    bgGradient: "from-amber-900/40 via-yellow-900/30 to-orange-900/20",
    character: "pioneer",
  },
  {
    id: "EMPATH",
    name: "共感者タイプ",
    emoji: "🤝",
    tagline: "人の力を引き出す天才",
    description:
      "あなたは高い共感力と人間理解を持つエンパス。人の気持ちを読む力があり、チームの雰囲気を作り出すのが得意です。その温かさと傾聴力は、周囲を自然と動かします。",
    strengths: ["深い傾聴力と共感力", "チームをまとめる調和力", "人の可能性を引き出す力"],
    growth: ["自分の意見を発信する力", "境界線の引き方・断る力", "自己投資の習慣化"],
    comment: "あなたが周りを助ける力は本物。そろそろ「自分自身」にもその優しさを向けよう。",
    color: "#34D399",
    accentColor: "#6EE7B7",
    bgGradient: "from-emerald-900/40 via-green-900/30 to-teal-900/20",
    character: "dreamer",
  },
  {
    id: "INNOVATOR",
    name: "革新者タイプ",
    emoji: "💡",
    tagline: "常識を疑い、世界を塗り替える人",
    description:
      "あなたは固定概念を壊すイノベーター。「なぜそうなのか」を問い続け、誰も思いつかない解決策を生み出します。創造性と独自の視点で、新しい価値を世界に届ける力があります。",
    strengths: ["ゼロイチの創造力", "常識を疑う批判的思考", "未来を見通す先見性"],
    growth: ["アイデアを形にする継続力", "共感者を増やす伝達力", "基礎・土台の積み上げ"],
    comment: "あなたのアイデアはすでに時代の先を行っている。あとは「伝える力」が世界を変える鍵。",
    color: "#E879F9",
    accentColor: "#F0ABFC",
    bgGradient: "from-fuchsia-900/40 via-purple-900/30 to-violet-900/20",
    character: "explorer",
  },
];

export type DiagnosisResult = {
  hensachi: number;
  type: DiagnosisType;
};

export function calcDiagnosis(answers: Choice[]): DiagnosisResult {
  const totalScore = answers.reduce((sum, a) => sum + a.score, 0);

  const hensachi = Math.max(
    35,
    Math.min(72, Math.round(35 + ((totalScore - 10) / 30) * 37))
  );

  // 各タイプのスコアを集計
  const traitTotals = answers.reduce(
    (acc, a) => {
      const t = a.traits;
      return {
        pioneer:    acc.pioneer    + t.pioneer,
        guardian:   acc.guardian   + t.guardian,
        explorer:   acc.explorer   + t.explorer,
        dreamer:    acc.dreamer    + t.dreamer,
        strategist: acc.strategist + t.strategist,
        executor:   acc.executor   + t.executor,
        empath:     acc.empath     + t.empath,
        innovator:  acc.innovator  + t.innovator,
      };
    },
    { pioneer:0, guardian:0, explorer:0, dreamer:0,
      strategist:0, executor:0, empath:0, innovator:0 }
  );

  type TraitKey = keyof typeof traitTotals;

  // 偏差値帯で候補タイプを絞り、その中で最高スコアのタイプを選ぶ
  const highBand: TraitKey[] = ["pioneer", "strategist", "executor", "innovator"];
  const midBand:  TraitKey[] = ["explorer", "guardian", "executor", "empath"];
  const lowBand:  TraitKey[] = ["dreamer", "empath", "explorer", "guardian"];

  const candidates: TraitKey[] =
    hensachi >= 60 ? highBand :
    hensachi >= 48 ? midBand  :
                     lowBand;

  const bestTrait = candidates.reduce((best, key) =>
    traitTotals[key] > traitTotals[best] ? key : best
  , candidates[0]);

  const typeIdMap: Record<TraitKey, string> = {
    pioneer:    "PIONEER",
    guardian:   "GUARDIAN",
    explorer:   "EXPLORER",
    dreamer:    "DREAMER",
    strategist: "STRATEGIST",
    executor:   "EXECUTOR",
    empath:     "EMPATH",
    innovator:  "INNOVATOR",
  };

  const typeId = typeIdMap[bestTrait];
  const type = diagnosisTypes.find((t) => t.id === typeId)!;

  return { hensachi, type };
}
