// 8タイプへの加点マップ
export type TraitScores = {
  pioneer: number;     // 開拓者：高スコア×挑戦
  guardian: number;    // 守護者：高スコア×安定
  explorer: number;    // 探求者：中スコア×知識
  dreamer: number;     // 夢想家：低スコア×想像
  strategist: number;  // 戦略家：高スコア×計画
  executor: number;    // 実行者：中スコア×行動
  empath: number;      // 共感者：中スコア×人間関係
  innovator: number;   // 革新者：高スコア×創造
};

export type Choice = {
  label: string;
  score: number;
  traitStable: number;    // 後方互換（未使用になるが残す）
  traitChallenge: number; // 後方互換
  traits: TraitScores;
};

export type Question = {
  id: number;
  text: string;
  choices: Choice[];
};

export const questions: Question[] = [
  {
    id: 1,
    text: "現在の働き方・学び方に対する感覚は？",
    choices: [
      { label: "毎日なんとなく過ぎている", score: 1, traitStable: 0, traitChallenge: 0,
        traits: { pioneer:0, guardian:0, explorer:0, dreamer:2, strategist:0, executor:0, empath:0, innovator:0 } },
      { label: "いまの生活は安定しているが、大きな変化は少ない", score: 2, traitStable: 1, traitChallenge: 0,
        traits: { pioneer:0, guardian:2, explorer:0, dreamer:1, strategist:1, executor:0, empath:1, innovator:0 } },
      { label: "より良くしようと少しずつ行動している", score: 3, traitStable: 0, traitChallenge: 1,
        traits: { pioneer:1, guardian:1, explorer:1, dreamer:0, strategist:1, executor:2, empath:0, innovator:1 } },
      { label: "明確な目標があり、日々かなり動いている", score: 4, traitStable: 0, traitChallenge: 2,
        traits: { pioneer:2, guardian:0, explorer:1, dreamer:0, strategist:2, executor:2, empath:0, innovator:1 } },
    ],
  },
  {
    id: 2,
    text: "収入に対する感覚は？",
    choices: [
      { label: "毎月かなり不安がある", score: 1, traitStable: 0, traitChallenge: 0,
        traits: { pioneer:0, guardian:0, explorer:0, dreamer:2, strategist:0, executor:0, empath:1, innovator:0 } },
      { label: "生活はできるが余裕は少ない", score: 2, traitStable: 1, traitChallenge: 0,
        traits: { pioneer:0, guardian:1, explorer:1, dreamer:1, strategist:0, executor:1, empath:1, innovator:0 } },
      { label: "ある程度余裕があり、将来も考えられている", score: 3, traitStable: 1, traitChallenge: 0,
        traits: { pioneer:0, guardian:2, explorer:1, dreamer:0, strategist:2, executor:1, empath:0, innovator:0 } },
      { label: "収入源を増やす意識があり、実際に動いている", score: 4, traitStable: 0, traitChallenge: 2,
        traits: { pioneer:2, guardian:0, explorer:1, dreamer:0, strategist:2, executor:2, empath:0, innovator:1 } },
    ],
  },
  {
    id: 3,
    text: "貯金・資産形成について最も近いものは？",
    choices: [
      { label: "ほぼできていない", score: 1, traitStable: 0, traitChallenge: 0,
        traits: { pioneer:0, guardian:0, explorer:0, dreamer:2, strategist:0, executor:0, empath:1, innovator:0 } },
      { label: "少しは意識している", score: 2, traitStable: 1, traitChallenge: 0,
        traits: { pioneer:0, guardian:1, explorer:1, dreamer:1, strategist:0, executor:1, empath:0, innovator:0 } },
      { label: "毎月ある程度できている", score: 3, traitStable: 1, traitChallenge: 0,
        traits: { pioneer:0, guardian:2, explorer:1, dreamer:0, strategist:2, executor:1, empath:0, innovator:0 } },
      { label: "投資や複数手段で将来に備えている", score: 4, traitStable: 0, traitChallenge: 2,
        traits: { pioneer:1, guardian:1, explorer:2, dreamer:0, strategist:2, executor:1, empath:0, innovator:1 } },
    ],
  },
  {
    id: 4,
    text: "新しいことへの向き合い方は？",
    choices: [
      { label: "失敗が怖くて、なるべく避けたい", score: 1, traitStable: 2, traitChallenge: 0,
        traits: { pioneer:0, guardian:1, explorer:0, dreamer:2, strategist:0, executor:0, empath:1, innovator:0 } },
      { label: "必要ならやるが、自分からはあまり動かない", score: 2, traitStable: 1, traitChallenge: 0,
        traits: { pioneer:0, guardian:2, explorer:1, dreamer:1, strategist:1, executor:0, empath:1, innovator:0 } },
      { label: "気になったらまず試してみる", score: 3, traitStable: 0, traitChallenge: 1,
        traits: { pioneer:1, guardian:0, explorer:2, dreamer:0, strategist:1, executor:2, empath:0, innovator:1 } },
      { label: "新しい挑戦にかなりワクワクする", score: 4, traitStable: 0, traitChallenge: 2,
        traits: { pioneer:2, guardian:0, explorer:1, dreamer:0, strategist:1, executor:1, empath:0, innovator:2 } },
    ],
  },
  {
    id: 5,
    text: "学習習慣は？",
    choices: [
      { label: "ほとんど学んでいない", score: 1, traitStable: 0, traitChallenge: 0,
        traits: { pioneer:0, guardian:0, explorer:0, dreamer:2, strategist:0, executor:0, empath:1, innovator:0 } },
      { label: "気が向いた時だけ学ぶ", score: 2, traitStable: 1, traitChallenge: 0,
        traits: { pioneer:0, guardian:1, explorer:1, dreamer:1, strategist:0, executor:1, empath:0, innovator:1 } },
      { label: "週に数回は学ぶ時間を取っている", score: 3, traitStable: 0, traitChallenge: 1,
        traits: { pioneer:1, guardian:1, explorer:2, dreamer:0, strategist:1, executor:1, empath:0, innovator:1 } },
      { label: "学びが生活習慣に組み込まれている", score: 4, traitStable: 0, traitChallenge: 2,
        traits: { pioneer:1, guardian:1, explorer:2, dreamer:0, strategist:2, executor:1, empath:0, innovator:2 } },
    ],
  },
  {
    id: 6,
    text: "行動スピードは？",
    choices: [
      { label: "考えすぎて動けないことが多い", score: 1, traitStable: 1, traitChallenge: 0,
        traits: { pioneer:0, guardian:0, explorer:1, dreamer:2, strategist:1, executor:0, empath:1, innovator:0 } },
      { label: "必要になれば動く", score: 2, traitStable: 1, traitChallenge: 0,
        traits: { pioneer:0, guardian:2, explorer:1, dreamer:0, strategist:1, executor:1, empath:1, innovator:0 } },
      { label: "まず小さく試すことが多い", score: 3, traitStable: 0, traitChallenge: 1,
        traits: { pioneer:1, guardian:0, explorer:1, dreamer:0, strategist:2, executor:2, empath:0, innovator:1 } },
      { label: "思いついたらかなり早く動く", score: 4, traitStable: 0, traitChallenge: 2,
        traits: { pioneer:2, guardian:0, explorer:0, dreamer:0, strategist:1, executor:2, empath:0, innovator:2 } },
    ],
  },
  {
    id: 7,
    text: "継続力について近いものは？",
    choices: [
      { label: "三日坊主になりやすい", score: 1, traitStable: 0, traitChallenge: 0,
        traits: { pioneer:0, guardian:0, explorer:0, dreamer:2, strategist:0, executor:0, empath:1, innovator:1 } },
      { label: "やる気がある時は続く", score: 2, traitStable: 1, traitChallenge: 0,
        traits: { pioneer:1, guardian:0, explorer:1, dreamer:1, strategist:0, executor:1, empath:0, innovator:1 } },
      { label: "決めたことはある程度続けられる", score: 3, traitStable: 2, traitChallenge: 0,
        traits: { pioneer:0, guardian:2, explorer:1, dreamer:0, strategist:1, executor:2, empath:1, innovator:0 } },
      { label: "仕組み化して長く継続できる", score: 4, traitStable: 2, traitChallenge: 0,
        traits: { pioneer:1, guardian:2, explorer:1, dreamer:0, strategist:2, executor:2, empath:0, innovator:0 } },
    ],
  },
  {
    id: 8,
    text: "人間関係は？",
    choices: [
      { label: "相談できる人がほとんどいない", score: 1, traitStable: 0, traitChallenge: 0,
        traits: { pioneer:0, guardian:0, explorer:1, dreamer:2, strategist:0, executor:0, empath:0, innovator:1 } },
      { label: "最低限の関係はある", score: 2, traitStable: 1, traitChallenge: 0,
        traits: { pioneer:0, guardian:1, explorer:1, dreamer:1, strategist:1, executor:1, empath:0, innovator:0 } },
      { label: "刺激をもらえる人が周りにいる", score: 3, traitStable: 0, traitChallenge: 1,
        traits: { pioneer:1, guardian:0, explorer:1, dreamer:0, strategist:1, executor:1, empath:1, innovator:2 } },
      { label: "良い仲間や応援してくれる人が多い", score: 4, traitStable: 0, traitChallenge: 2,
        traits: { pioneer:1, guardian:1, explorer:0, dreamer:0, strategist:1, executor:1, empath:2, innovator:1 } },
    ],
  },
  {
    id: 9,
    text: "健康や生活習慣は？",
    choices: [
      { label: "睡眠や食事がかなり乱れている", score: 1, traitStable: 0, traitChallenge: 0,
        traits: { pioneer:0, guardian:0, explorer:0, dreamer:2, strategist:0, executor:0, empath:1, innovator:1 } },
      { label: "あまり良くないが最低限は保っている", score: 2, traitStable: 1, traitChallenge: 0,
        traits: { pioneer:0, guardian:1, explorer:1, dreamer:1, strategist:0, executor:1, empath:1, innovator:0 } },
      { label: "生活習慣を意識している", score: 3, traitStable: 2, traitChallenge: 0,
        traits: { pioneer:0, guardian:2, explorer:1, dreamer:0, strategist:2, executor:1, empath:1, innovator:0 } },
      { label: "心身のコンディション管理をかなり大事にしている", score: 4, traitStable: 2, traitChallenge: 0,
        traits: { pioneer:1, guardian:2, explorer:1, dreamer:0, strategist:2, executor:2, empath:0, innovator:0 } },
    ],
  },
  {
    id: 10,
    text: "1年後の自分を想像した時に近いものは？",
    choices: [
      { label: "あまり変わっていない気がする", score: 1, traitStable: 1, traitChallenge: 0,
        traits: { pioneer:0, guardian:1, explorer:0, dreamer:2, strategist:0, executor:0, empath:1, innovator:0 } },
      { label: "少しは良くなっていたい", score: 2, traitStable: 1, traitChallenge: 0,
        traits: { pioneer:0, guardian:1, explorer:1, dreamer:1, strategist:1, executor:1, empath:1, innovator:0 } },
      { label: "明確に成長していたいし、そのために動いている", score: 3, traitStable: 0, traitChallenge: 1,
        traits: { pioneer:1, guardian:1, explorer:2, dreamer:0, strategist:2, executor:2, empath:0, innovator:1 } },
      { label: "別人レベルで変わるつもりでいる", score: 4, traitStable: 0, traitChallenge: 2,
        traits: { pioneer:2, guardian:0, explorer:1, dreamer:0, strategist:1, executor:1, empath:0, innovator:2 } },
    ],
  },
];
