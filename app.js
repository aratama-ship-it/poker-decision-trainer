const ACTION_LABELS = {
  fold: "Fold",
  call: "Call",
  raise: "Raise",
  check: "Check",
  bet: "Bet",
};

const ACTION_DESCRIPTIONS = {
  fold: "降りる",
  call: "ついていく",
  raise: "レイズする",
  check: "様子を見る",
  bet: "自分から賭ける",
};

const GLOSSARY = {
  キッカー:
    "ペアを作っていない方の手札のこと。同じペア同士の勝負では、このカードが強い方が勝ちます。例: A8でAのペアができた時、8がキッカー。",
  フラッシュドロー:
    "同じマークが4枚そろっていて、あと1枚同じマークが来ればフラッシュが完成する状態。当たりは残り9枚あり、かなり完成しやすいドローです。",
  ストレートドロー:
    "あと1枚で数字がつながってストレートが完成する状態。何枚のカードで完成するか（待ちの広さ）が重要です。",
  ドロー: "あと1枚特定のカードが来れば強い役が完成する状態のこと。例: フラッシュドロー。",
  アウツ: "引けば自分の手が勝ちに変わる残りカードの枚数。多いほど期待でき、追う価値があるかの目安になります。",
  トップペア: "ボード（共有カード）の一番高いカードと手札でできたペアのこと。そこそこ強いですが、絶対の手ではありません。",
  ポケットペア: "配られた手札2枚が最初からペアになっていること。例: 88。ボード次第で価値が大きく変わります。",
  オーバーカード: "自分のペアより高いカードのこと。ボードに自分のペアより高いカードが出ると、ペアの価値は下がります。",
  "2ペア": "違う数字のペアを2組同時に持っている役。フロップではかなり強い部類です。",
  スーテッド: "手札2枚が同じマークのこと。手の表記では s を付けます（例: 98s）。フラッシュの伸びしろが少し加わります。",
  オフスート: "手札2枚のマークが違うこと。手の表記では o を付けます（例: K7o）。",
  主導権: "直前にRaiseやBetで攻めた側であること。攻めた側は「相手が降りて勝つ」チャンスも持てるため有利です。",
  スロープレイ: "強い手をわざと弱く見せて、CheckやCallで隠すこと。ポットが育たず逆転も許しやすいので、初心者は基本やらない方が安定します。",
  ポットコントロール: "中くらいの強さの手の時に、Betを控えてポット（賭けチップの合計）を大きくしすぎないようにすること。",
  継続ベット: "プリフロップでRaiseした人が、フロップでも続けて小さくBetすること。C-Betとも呼びます。",
  ブラインド: "SBとBBが最初に強制で払うチップのこと。払っていること自体は、参加する理由にはなりません。",
  "3bet": "相手のRaiseに対して、さらにRaiseし返すこと。強い手で価値を取りにいく基本の攻めです。",
  オーバーペア: "手札のポケットペアが、ボードのどのカードよりも大きいこと。例: ボード9-4-2でTTを持っている状態。",
  スケアカード: "ボードに落ちることで、相手のフラッシュやストレートが完成しやすくなる怖いカードのこと。落ちただけで即座に降りる理由にはなりません。",
  ブラフキャッチ: "自分の手が特別強くなくても、相手のブラフに勝てる可能性があるためにCallすること。Betが小さいほど成立しやすくなります。",
  薄いバリューベット:
    "絶対の自信はないが、相手の弱い手からもう一段お金を取れそうな場面でのBetのこと。降ろされても損は小さく、呼ばれれば得をします。",
  ポットオッズ:
    "今のポットの大きさと、Callするために必要な額を比べた割合のこと。必要な勝率の目安になり、Betが小さいほどCallしやすくなります。",
  オーバーベット: "ポットの大きさより大きい金額のBetのこと。初心者のうちは、強い手のサインとして受け取るのが安全です。",
  ストーリー:
    "ここまでの自分のアクションが、実際にどんな手に見えるかということ。それまでの流れと矛盾するBetは、相手に見抜かれやすくなります。",
  オールイン:
    "残りのチップを全部賭けること。言葉の迫力に反応せず、金額とポットの大きさを見て判断します。",
  必要勝率:
    "Callが得かどうかの目安になる、最低限勝てていないといけない確率のこと。ポットオッズから計算できます。Betが小さいほど必要勝率も下がり、Callしやすくなります。",
};

const GLOSSARY_TERMS = Object.keys(GLOSSARY).sort((a, b) => b.length - a.length);
const GLOSSARY_PATTERN = new RegExp(GLOSSARY_TERMS.join("|"), "g");

const POSITION_LABELS = {
  LJ: "早い",
  HJ: "中盤",
  CO: "終盤",
  BTN: "ボタン",
  SB: "SB",
  BB: "BB",
};

const POSITION_SEATS = [
  { key: "LJ", className: "seat-lj" },
  { key: "HJ", className: "seat-hj" },
  { key: "CO", className: "seat-co" },
  { key: "BTN", className: "seat-btn" },
  { key: "SB", className: "seat-sb" },
  { key: "BB", className: "seat-bb" },
];

const PREFLOP_ORDER = ["LJ", "HJ", "CO", "BTN", "SB", "BB"];
const POSTFLOP_ORDER = ["SB", "BB", "LJ", "HJ", "CO", "BTN"];

const STORAGE_KEY = "poker-decision-trainer-records-v1";
const DRILL_SIZE = 5;
const SOURCE_REF = "player_count_agnostic_manual_set";

const questions = [
  {
    id: "pf-beginner-001",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "preflop",
    stackDepthBb: 100,
    heroPosition: "LJ",
    heroPositionLabel: "LJ（早いポジション）",
    heroHand: "K7o",
    displayCards: ["K♣", "7♦"],
    actionHistoryLabel: "全員Foldであなたまで回った",
    actionSteps: [
      { street: "preflop", text: "全員Foldであなたまで回った" },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "fold",
    acceptableActions: ["fold"],
    focusTag: "position",
    mistakeName: "K持ち過信",
    primaryMistakeTag: "too_loose",
    mistakeTags: ["参加しすぎ", "ポジション無視", "キッカー軽視"],
    wrongActionExplanations: {
      call: "Callで安く見たい気持ちは分かりますが、LJのK7oはフロップ後に弱いトップペアで苦しくなりやすいです。",
      raise: "これは参加しすぎです。Kがあるだけで強いと思うのは、初心者がかなりやりがちなミスです。",
    },
    explanationSimple:
      "Kがあるので強そうに見えますが、キッカーが弱く、早いポジションでは後ろに強い手を持った相手が残っています。",
    explanationDetailed:
      "100BBのキャッシュゲームで早めのポジションから入る時は、後ろに強い手を持ったプレイヤーが残っている前提になります。K7oは強いKに支配されやすく、初心者ほどフロップ後に降りにくい形を作ります。",
    beginnerTakeaway:
      "早いポジションでは、Kがあるだけで参加しない。見た目よりかなり強い手だけで入る。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "pf-beginner-002",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "preflop",
    stackDepthBb: 100,
    heroPosition: "BTN",
    heroPositionLabel: "BTN（ボタン）",
    heroHand: "AJo",
    displayCards: ["A♠", "J♦"],
    actionHistoryLabel: "全員Foldであなたまで回った",
    actionSteps: [
      { street: "preflop", text: "全員Foldであなたまで回った" },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "raise",
    acceptableActions: ["raise"],
    focusTag: "initiative",
    mistakeName: "なんとなくコール",
    primaryMistakeTag: "call_vs_raise",
    mistakeTags: ["なんとなくコール", "主導権を取らない"],
    wrongActionExplanations: {
      fold: "これは降りすぎです。BTNで全員Foldなら、AJoは十分に主導権を取りにいける手です。",
      call: "そのCallは様子見ではなく、損な癖になりやすいです。誰も参加していないなら、入る時は基本Raiseです。",
    },
    explanationSimple:
      "ButtonのAJoは、全員Foldで回ってきたならRaiseが基本です。Callにするとブラインドに安く参加され、ポジションの良さを活かしにくくなります。",
    explanationDetailed:
      "BTNは最も有利なポジションです。強めのAを持っている時にCallで済ませると、相手に安くフロップを見せ、こちらの主導権も消えます。",
    beginnerTakeaway:
      "誰も入っていない時は、参加するなら基本はRaise。Callで逃げない。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "pf-beginner-003",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "preflop",
    stackDepthBb: 100,
    heroPosition: "SB",
    heroPositionLabel: "SB（スモールブラインド）",
    heroHand: "Q9o",
    displayCards: ["Q♥", "9♣"],
    actionHistoryLabel: "BTNがRaise、あなたはSB",
    actionSteps: [
      { street: "preflop", actions: [["BTN", "Raise"]] },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "fold",
    acceptableActions: ["fold"],
    focusTag: "blind_defense",
    mistakeName: "ブラインド守りすぎ",
    primaryMistakeTag: "too_loose",
    mistakeTags: ["ブラインド守りすぎ", "レイズへの楽観コール"],
    wrongActionExplanations: {
      call: "ブラインドを払っているから守る、は理由として弱いです。SBのCallは不利なポジションで難しい展開を作りがちです。",
      raise: "Q9oで無理に反撃する場面ではありません。BTNのRaiseに対して、弱めのオフスートは捨てる判断が大事です。",
    },
    explanationSimple:
      "SBはフロップ後に不利な位置からプレイします。Q9oは見た目より扱いにくく、BTNのRaiseに広くついていくと参加しすぎになります。",
    explanationDetailed:
      "SBはすでに0.5BBを払っていますが、それは参加を正当化する理由にはなりません。CallするとBBも入りやすく、ポジションの悪いまま微妙な手で戦うことになります。",
    beginnerTakeaway:
      "ブラインドを払ったから守る、で決めない。SBでは特にCallしすぎない。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "pf-beginner-004",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "preflop",
    stackDepthBb: 100,
    heroPosition: "BB",
    heroPositionLabel: "BB（ビッグブラインド）",
    heroHand: "JTs",
    displayCards: ["J♠", "T♠"],
    actionHistoryLabel: "BTNが小さめにRaise、SBはFold",
    actionSteps: [
      { street: "preflop", actions: [["BTN", "Raise（小さめ）"], ["SB", "Fold"]] },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "call",
    acceptableActions: ["call"],
    focusTag: "blind_defense",
    mistakeName: "怖がりフォールド",
    primaryMistakeTag: "too_tight",
    mistakeTags: ["怖がりフォールド", "ブラインド判断"],
    wrongActionExplanations: {
      fold: "これは少し降りすぎです。BBで小さめのBTN Raiseなら、JTsは戦える形が多い手です。",
      raise: "毎回反撃する必要はありません。JTsはCallでフロップを見て、当たり方を見ながら進める基本形で十分です。",
    },
    explanationSimple:
      "JTsはつながりとスーテッドがあり、BBで小さめのBTN Raiseに対してはCallで守りやすい手です。",
    explanationDetailed:
      "BBはすでに1BBを出しているため、追加で必要な額が小さい場面があります。ただし何でも守るわけではなく、JTsのようにフロップ後の伸びしろがある手から守ります。",
    beginnerTakeaway:
      "BBでは何でも降りない。ただし守る理由がある手を選ぶ。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "pf-beginner-005",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "preflop",
    stackDepthBb: 100,
    heroPosition: "CO",
    heroPositionLabel: "CO（カットオフ）",
    heroHand: "QQ",
    displayCards: ["Q♦", "Q♣"],
    actionHistoryLabel: "LJがRaise、あなたはCO",
    actionSteps: [
      { street: "preflop", actions: [["LJ", "Raise"]] },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "raise",
    acceptableActions: ["raise"],
    focusTag: "three_bet",
    mistakeName: "強い手で弱気",
    primaryMistakeTag: "initiative",
    mistakeTags: ["強い手で弱気", "主導権を取らない", "3bet入口"],
    wrongActionExplanations: {
      fold: "これは怖がりすぎです。QQはかなり強い手で、相手のRaiseを見ても簡単に捨てる手ではありません。",
      call: "強い手をCallにして隠すより、まずはRaiseで価値を取りにいく発想を持ちます。弱気なCallは主導権を逃します。",
    },
    explanationSimple:
      "QQはプリフロップで非常に強い手です。LJのRaiseに対しても、初心者向けの基本はRaiseで強さをはっきり出すことです。",
    explanationDetailed:
      "相手やサイズで例外はありますが、MVPでは分かりやすい強い手から3betの入口を覚えます。強い手でただCallすると、後ろのプレイヤーにも参加されやすくなります。",
    beginnerTakeaway:
      "強い手では弱気にCallしない。QQ+/AK級はRaiseで主導権を取る。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "pf-beginner-006",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "preflop",
    stackDepthBb: 100,
    heroPosition: "LJ",
    heroPositionLabel: "LJ（早いポジション）",
    heroHand: "A8o",
    displayCards: ["A♥", "8♣"],
    actionHistoryLabel: "全員Foldであなたまで回った",
    actionSteps: [
      { street: "preflop", text: "全員Foldであなたまで回った" },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "fold",
    acceptableActions: ["fold"],
    focusTag: "kicker",
    mistakeName: "A持ち過信",
    primaryMistakeTag: "dominated_hand",
    mistakeTags: ["A持ち過信", "キッカー軽視", "参加しすぎ"],
    wrongActionExplanations: {
      call: "Aがあるから見たい、というCallはかなり危険です。早いポジションの弱いAは、当たっても強いAに負けやすい形になります。",
      raise: "これはAを過信しています。A8oは早いポジションから強く入るほどの手ではありません。",
    },
    explanationSimple:
      "A8oはAがあるので強そうに見えますが、キッカーが弱く、早いポジションでは支配されやすい手です。",
    explanationDetailed:
      "弱いAで参加すると、フロップでAが当たった時ほど危なくなります。相手のAQ、AJ、ATのような強いAに負けているのに降りにくいからです。",
    beginnerTakeaway:
      "早いポジションでは、Aがあるだけで参加しない。キッカーまで見る。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "pf-beginner-007",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "preflop",
    stackDepthBb: 100,
    heroPosition: "CO",
    heroPositionLabel: "CO（カットオフ）",
    heroHand: "ATo",
    displayCards: ["A♣", "T♦"],
    actionHistoryLabel: "全員Foldであなたまで回った",
    actionSteps: [
      { street: "preflop", text: "全員Foldであなたまで回った" },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "raise",
    acceptableActions: ["raise"],
    focusTag: "open_range",
    mistakeName: "怖がりフォールド",
    primaryMistakeTag: "too_tight",
    mistakeTags: ["怖がりフォールド", "ポジション無視"],
    wrongActionExplanations: {
      fold: "これは少し降りすぎです。COで全員Foldなら、AToは十分にRaiseできる手です。",
      call: "Callで様子見する場面ではありません。誰も入っていないなら、参加する時は基本Raiseです。",
    },
    explanationSimple:
      "COで全員Foldなら、AToは主導権を取りにいける手です。CallではなくRaiseが基本です。",
    explanationDetailed:
      "後ろの人数が少ないポジションでは、早いポジションより入れる手が広がります。AToは強すぎる手ではありませんが、COのOpenとしては基本に入れやすい部類です。",
    beginnerTakeaway:
      "後ろの人数が少ない位置では、入れる手が増える。入るならCallではなくRaise。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "pf-beginner-008",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "preflop",
    stackDepthBb: 100,
    heroPosition: "BTN",
    heroPositionLabel: "BTN（ボタン）",
    heroHand: "72o",
    displayCards: ["7♠", "2♦"],
    actionHistoryLabel: "全員Foldであなたまで回った",
    actionSteps: [
      { street: "preflop", text: "全員Foldであなたまで回った" },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "fold",
    acceptableActions: ["fold"],
    focusTag: "starting_hand",
    mistakeName: "ポジション過信",
    primaryMistakeTag: "too_loose",
    mistakeTags: ["ポジション過信", "参加しすぎ"],
    wrongActionExplanations: {
      call: "Buttonだから見たい、は理由として弱いです。72oはフロップ後の伸びしろがかなり少ない手です。",
      raise: "Buttonでも何でもRaiseしてよいわけではありません。72oはさすがに捨てる基本を覚えましょう。",
    },
    explanationSimple:
      "Buttonは有利なポジションですが、72oのような最低クラスの手まで参加する必要はありません。",
    explanationDetailed:
      "ポジションが良いほど参加できる手は増えますが、ハンドの弱さを完全に消せるわけではありません。72oはペアや強いドローになりにくく、当たっても弱い形が多いです。",
    beginnerTakeaway:
      "良いポジションでも、最低クラスの手は捨てる。ポジションだけで参加しない。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "pf-beginner-009",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "preflop",
    stackDepthBb: 100,
    heroPosition: "SB",
    heroPositionLabel: "SB（スモールブラインド）",
    heroHand: "A5o",
    displayCards: ["A♦", "5♣"],
    actionHistoryLabel: "COがRaise、BTNはFold、あなたはSB",
    actionSteps: [
      { street: "preflop", actions: [["CO", "Raise"], ["BTN", "Fold"]] },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "fold",
    acceptableActions: ["fold"],
    focusTag: "dominated_hand",
    mistakeName: "A持ち過信",
    primaryMistakeTag: "dominated_hand",
    mistakeTags: ["A持ち過信", "レイズへの楽観コール", "ブラインド守りすぎ"],
    wrongActionExplanations: {
      call: "AがあるからCallは危険です。SBでA5oをCallすると、不利な位置で弱いAを抱える展開になりやすいです。",
      raise: "A5sなら別の考え方もありますが、A5oで無理に反撃する必要はありません。まずはFoldで十分です。",
    },
    explanationSimple:
      "A5oはAがあるだけで、相手のRaiseに対して強く戦える手ではありません。SBの不利な位置も重なります。",
    explanationDetailed:
      "A5oはスーテッドではなく、フラッシュの伸びしろもありません。Aが当たってもキッカーで負けやすく、SBからはフロップ後も先に行動することになります。",
    beginnerTakeaway:
      "相手のRaiseに対して、弱いAで楽観的にCallしない。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "pf-beginner-010",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "preflop",
    stackDepthBb: 100,
    heroPosition: "BB",
    heroPositionLabel: "BB（ビッグブラインド）",
    heroHand: "72o",
    displayCards: ["7♣", "2♥"],
    actionHistoryLabel: "BTNが小さめにRaise、SBはFold",
    actionSteps: [
      { street: "preflop", actions: [["BTN", "Raise（小さめ）"], ["SB", "Fold"]] },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "fold",
    acceptableActions: ["fold"],
    focusTag: "blind_defense",
    mistakeName: "ブラインド守りすぎ",
    primaryMistakeTag: "too_loose",
    mistakeTags: ["ブラインド守りすぎ", "参加しすぎ"],
    wrongActionExplanations: {
      call: "安いからCall、はかなり危ない癖です。72oは安くても守る理由が弱すぎます。",
      raise: "弱すぎる手で反撃しても、フロップ後に苦しい形が増えます。ここは素直にFoldです。",
    },
    explanationSimple:
      "BBは守れる場面もありますが、72oのような手まで守る必要はありません。安いことだけを理由にしないでください。",
    explanationDetailed:
      "BBでは追加額が小さいことがありますが、ハンドの質はまだ重要です。72oは当たり方が弱く、フロップ後に続けられる形が少ないため、初心者は捨てる方が安定します。",
    beginnerTakeaway:
      "BBでも何でも守らない。安いからCall、で判断しない。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "pf-beginner-011",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "preflop",
    stackDepthBb: 100,
    heroPosition: "CO",
    heroPositionLabel: "CO（カットオフ）",
    heroHand: "AA",
    displayCards: ["A♠", "A♦"],
    actionHistoryLabel: "LJがRaise、あなたはCO",
    actionSteps: [
      { street: "preflop", actions: [["LJ", "Raise"]] },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "raise",
    acceptableActions: ["raise"],
    focusTag: "three_bet",
    mistakeName: "強い手で弱気",
    primaryMistakeTag: "initiative",
    mistakeTags: ["強い手で弱気", "主導権を取らない"],
    wrongActionExplanations: {
      fold: "これは絶対に怖がりすぎです。AAはプリフロップ最強の手で、ここで降りる理由はありません。",
      call: "AAを隠したい気持ちは分かりますが、初心者向けにはまずRaiseで価値を取りにいくのが基本です。",
    },
    explanationSimple:
      "AAはプリフロップ最強の手です。相手のRaiseに対しては、Callで弱く見せるよりRaiseで価値を取りにいくのが基本です。",
    explanationDetailed:
      "強い手をCallだけにすると、後ろのプレイヤーに安く参加される可能性が上がります。まずは強い手でポットを大きくし、主導権を取る感覚を覚えましょう。",
    beginnerTakeaway:
      "最強クラスの手は弱気にCallしない。Raiseで価値を取りにいく。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "high",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "pf-beginner-012",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "preflop",
    stackDepthBb: 100,
    heroPosition: "HJ",
    heroPositionLabel: "HJ（中盤寄りのポジション）",
    heroHand: "T4s",
    displayCards: ["T♥", "4♥"],
    actionHistoryLabel: "全員Foldであなたまで回った",
    actionSteps: [
      { street: "preflop", text: "全員Foldであなたまで回った" },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "fold",
    acceptableActions: ["fold"],
    focusTag: "starting_hand",
    mistakeName: "スーテッド信仰",
    primaryMistakeTag: "too_loose",
    mistakeTags: ["スーテッド信仰", "参加しすぎ"],
    wrongActionExplanations: {
      call: "スーテッドだから見たい、は初心者がかなりやりがちなミスです。T4sはつながりも弱く、参加理由が足りません。",
      raise: "スーテッドというだけでRaiseする手ではありません。T4sは基本的に捨てます。",
    },
    explanationSimple:
      "同じスートでも、T4sは弱い手です。フラッシュだけを期待して参加すると、長期的に払いすぎになりやすいです。",
    explanationDetailed:
      "スーテッドはたしかに価値を少し上げますが、どんな手でも参加できる魔法ではありません。T4sはキッカーも弱く、ストレートにもなりにくい形です。",
    beginnerTakeaway:
      "スーテッドなら何でも参加、はやめる。数字のつながりと強さも見る。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "pf-beginner-013",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "preflop",
    stackDepthBb: 100,
    heroPosition: "BTN",
    heroPositionLabel: "BTN（ボタン）",
    heroHand: "KQo",
    displayCards: ["K♠", "Q♦"],
    actionHistoryLabel: "全員Foldであなたまで回った",
    actionSteps: [
      { street: "preflop", text: "全員Foldであなたまで回った" },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "raise",
    acceptableActions: ["raise"],
    focusTag: "open_range",
    mistakeName: "なんとなくコール",
    primaryMistakeTag: "call_vs_raise",
    mistakeTags: ["なんとなくコール", "主導権を取らない"],
    wrongActionExplanations: {
      fold: "これは降りすぎです。BTNで全員Foldなら、KQoは十分にRaiseできる強さがあります。",
      call: "Callで安く見るより、Raiseで主導権を取りましょう。BTNのKQoは様子見する手ではありません。",
    },
    explanationSimple:
      "BTNで全員Foldなら、KQoはRaiseが基本です。ポジションとハンドの強さを活かします。",
    explanationDetailed:
      "KQoは最強ではありませんが、BTNで未参加ならかなり扱いやすい手です。Callにするとブラインドに安く参加され、こちらの主導権がなくなります。",
    beginnerTakeaway:
      "良いポジションで強めの手なら、CallではなくRaiseで入る。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "pf-beginner-014",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "preflop",
    stackDepthBb: 100,
    heroPosition: "BB",
    heroPositionLabel: "BB（ビッグブラインド）",
    heroHand: "AKo",
    displayCards: ["A♣", "K♦"],
    actionHistoryLabel: "COがRaise、BTNとSBはFold",
    actionSteps: [
      { street: "preflop", actions: [["CO", "Raise"], ["BTN・SB", "Fold"]] },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "raise",
    acceptableActions: ["raise"],
    focusTag: "three_bet",
    mistakeName: "強い手で弱気",
    primaryMistakeTag: "initiative",
    mistakeTags: ["強い手で弱気", "3bet入口"],
    wrongActionExplanations: {
      fold: "これは怖がりすぎです。AKoはかなり強い手で、COのRaiseに対して簡単に捨てる手ではありません。",
      call: "AKoをCallだけにするのは弱気です。初心者向けには、まずRaiseで強い手として扱う感覚を覚えましょう。",
    },
    explanationSimple:
      "AKoはプリフロップで非常に強い手です。COのRaiseに対しては、Raiseで主導権を取りにいくのが基本です。",
    explanationDetailed:
      "AKoはペアではありませんが、相手の多くのA系やK系を支配しやすい手です。Callだけにすると、強さを活かしきれないままフロップを見ることになります。",
    beginnerTakeaway:
      "AKは強い手として扱う。相手のRaiseに対して弱気にCallしない。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "pf-beginner-015",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "preflop",
    stackDepthBb: 100,
    heroPosition: "SB",
    heroPositionLabel: "SB（スモールブラインド）",
    heroHand: "KJs",
    displayCards: ["K♥", "J♥"],
    actionHistoryLabel: "全員FoldでSBのあなたまで回った",
    actionSteps: [
      { street: "preflop", text: "全員FoldでSBのあなたまで回った" },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "raise",
    acceptableActions: ["raise"],
    focusTag: "initiative",
    mistakeName: "なんとなくコール",
    primaryMistakeTag: "call_vs_raise",
    mistakeTags: ["なんとなくコール", "主導権を取らない"],
    wrongActionExplanations: {
      fold: "これは降りすぎです。SBまで全員Foldなら、KJsはBBに対してRaiseで入れる手です。",
      call: "SBでCallして安く見たい、は損な癖になりやすいです。入るならRaiseで主導権を取りましょう。",
    },
    explanationSimple:
      "SBまで全員Foldなら、KJsはRaiseで入れる手です。Callで済ませるとBBに安くフロップを見せます。",
    explanationDetailed:
      "SBはフロップ後に不利な位置ですが、全員Foldで残りはBBだけです。参加するなら主導権を取るためにRaiseする、という基本形を覚えます。",
    beginnerTakeaway:
      "SBで入るなら、ただのCallではなくRaiseで主導権を取る。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "fl-beginner-001",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "flop",
    stackDepthBb: 100,
    heroPosition: "BTN",
    heroPositionLabel: "BTN（ボタン）",
    heroHand: "KQo",
    displayCards: ["K♠", "Q♥"],
    boardCards: ["Q♦", "7♣", "2♠"],
    actionHistoryLabel: "あなたがBTNでRaise、BBがCall。フロップでBBはCheck",
    actionSteps: [
      { street: "preflop", actions: [["あなたBTN", "Raise"], ["BB", "Call"]] },
      { street: "flop", actions: [["BB", "Check"]] },
    ],
    options: ["check", "bet"],
    recommendedAction: "bet",
    acceptableActions: ["bet"],
    focusTag: "value_bet",
    mistakeName: "当たったのにチェック",
    primaryMistakeTag: "too_passive",
    mistakeTags: ["当たったのにチェック", "価値の取り逃し"],
    wrongActionExplanations: {
      check: "これは価値の取り逃しです。トップペアに良いキッカーが付いた強い手で、相手からお金を取れる場面をタダで流しています。",
    },
    explanationSimple:
      "Qのトップペアに強いKのキッカーが付いています。相手がCheckしたなら、Betして弱いペアやドローからお金を取りにいくのが基本です。",
    explanationDetailed:
      "強い手はBetしないとお金になりません。このボードは危険なドローも少なく、次のカードを無料で見せる理由がありません。当たった時にこそBetする習慣が、フロップの基本の第一歩です。",
    beginnerTakeaway:
      "良いキッカー付きのトップペアが当たったら、CheckではなくBetで価値を取る。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "fl-beginner-002",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "flop",
    stackDepthBb: 100,
    heroPosition: "BB",
    heroPositionLabel: "BB（ビッグブラインド）",
    heroHand: "JTs",
    displayCards: ["J♥", "T♥"],
    boardCards: ["A♠", "8♦", "3♣"],
    actionHistoryLabel: "BTNのRaiseにBBのあなたがCall。あなたのCheckにBTNが半ポットをBet",
    actionSteps: [
      { street: "preflop", actions: [["BTN", "Raise"], ["あなたBB", "Call"]] },
      { street: "flop", actions: [["あなた", "Check"], ["BTN", "Bet（半ポット）"]] },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "fold",
    acceptableActions: ["fold"],
    focusTag: "missed_flop",
    mistakeName: "何もないのに粘る",
    primaryMistakeTag: "too_loose",
    mistakeTags: ["何もないのに粘る", "楽観コール"],
    wrongActionExplanations: {
      call: "「何か来るかも」のCallはかなり損な癖です。今のあなたはペアもドローもなく、次のカードで良くなる形がほとんどありません。",
      raise: "何もない手で反撃するのはまだ早いです。まずは「外れたら素直に降りる」を体に入れましょう。",
    },
    explanationSimple:
      "JTsは良い手でしたが、このフロップには全くかすっていません。ペアなし・ドローなしでBetにつきあう理由がありません。",
    explanationDetailed:
      "プリフロップで良い手だったことと、フロップ後に続ける理由があることは別問題です。外れた回に払うお金を減らすことが、初心者の収支を一番大きく改善します。",
    beginnerTakeaway:
      "フロップに当たらなかったら、プリフロップの手の良さは忘れて降りる。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "fl-beginner-003",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "flop",
    stackDepthBb: 100,
    heroPosition: "BB",
    heroPositionLabel: "BB（ビッグブラインド）",
    heroHand: "88",
    displayCards: ["8♠", "8♥"],
    boardCards: ["A♦", "K♣", "6♠"],
    actionHistoryLabel: "COのRaiseにBBのあなたがCall。あなたのCheckにCOが大きめにBet",
    actionSteps: [
      { street: "preflop", actions: [["CO", "Raise"], ["あなたBB", "Call"]] },
      { street: "flop", actions: [["あなた", "Check"], ["CO", "Bet（大きめ）"]] },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "fold",
    acceptableActions: ["fold"],
    focusTag: "overcards_board",
    mistakeName: "ポケット過信",
    primaryMistakeTag: "too_loose",
    mistakeTags: ["ポケット過信", "ボードを見ない"],
    wrongActionExplanations: {
      call: "ペアがあるからCall、は危険です。AとKが両方出たボードでは、Raiseしてきた相手の多くの手に負けています。",
      raise: "88でこのボードに反撃するのはかなり無理があります。相手のAやKに対して、良くなるカードはほぼ2枚しかありません。",
    },
    explanationSimple:
      "88はプリフロップでは悪くない手ですが、AとKが出たボードでは「ただの小さいペア」になります。相手のBetに素直に降りる場面です。",
    explanationDetailed:
      "ポケットペアの価値はボード次第で大きく変わります。自分より上のカードが2枚も出て、しかも相手がRaiseしてきた側なら、AやKを持っている可能性が十分あります。逆転できるのは残り2枚の8だけです。",
    beginnerTakeaway:
      "ポケットペアより上のカードが並んだら、価値が下がったと認めて降りる。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "fl-beginner-004",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "flop",
    stackDepthBb: 100,
    heroPosition: "BB",
    heroPositionLabel: "BB（ビッグブラインド）",
    heroHand: "98s",
    displayCards: ["9♥", "8♥"],
    boardCards: ["K♥", "6♥", "2♠"],
    actionHistoryLabel: "BTNの小さめRaiseにBBのあなたがCall。あなたのCheckにBTNがポットの3分の1をBet",
    actionSteps: [
      { street: "preflop", actions: [["BTN", "Raise（小さめ）"], ["あなたBB", "Call"]] },
      { street: "flop", actions: [["あなた", "Check"], ["BTN", "Bet（1/3ポット）"]] },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "call",
    acceptableActions: ["call"],
    focusTag: "draw_odds",
    mistakeName: "怖がりフォールド",
    primaryMistakeTag: "too_tight",
    mistakeTags: ["怖がりフォールド", "ドローの値段を見ない"],
    wrongActionExplanations: {
      fold: "これは降りすぎです。フラッシュドローは9枚も当たりがあり、この小さいBetなら十分に見合います。",
      raise: "反撃という考え方もありますが、まずは「良いドローを安く追う」基本形から覚えましょう。ここはCallで十分です。",
    },
    explanationSimple:
      "ハートが2枚落ちて、あと1枚でフラッシュが完成するドローです。相手のBetが小さいので、Callして次のカードを見るのが基本です。",
    explanationDetailed:
      "フラッシュドローは残りのハート9枚が当たりで、フロップから見るとかなり完成しやすいドローです。大事なのは「ドローの強さ」と「払う値段」をセットで見ること。小さいBetなら追い、大きいBetなら考え直します。",
    beginnerTakeaway:
      "強いドローは、値段が安ければ降りない。ドローの枚数と値段をセットで見る。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "fl-beginner-005",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "flop",
    stackDepthBb: 100,
    heroPosition: "BTN",
    heroPositionLabel: "BTN（ボタン）",
    heroHand: "JTs",
    displayCards: ["J♠", "T♠"],
    boardCards: ["K♦", "8♣", "7♥"],
    actionHistoryLabel: "COのRaiseにBTNのあなたがCall。フロップでCOがポットと同じ大きさをBet",
    actionSteps: [
      { street: "preflop", actions: [["CO", "Raise"], ["あなたBTN", "Call"]] },
      { street: "flop", actions: [["CO", "Bet（ポット大）"]] },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "fold",
    acceptableActions: ["fold"],
    focusTag: "draw_discipline",
    mistakeName: "ドロー過信",
    primaryMistakeTag: "too_loose",
    mistakeTags: ["ドロー過信", "アウツを数えない"],
    wrongActionExplanations: {
      call: "同じ「ドロー」でも中身が違います。ストレートに必要なのは9だけの4枚で、ポットと同じ大きさのBetに払うには当たりが少なすぎます。",
      raise: "弱いドローで反撃すると、傷を深くしやすいです。まずはドローの枚数を数える癖をつけましょう。",
    },
    explanationSimple:
      "一見ストレートが狙えそうですが、完成するのは9が来た時だけの4枚です。この大きなBetに対しては割に合いません。",
    explanationDetailed:
      "フラッシュドロー（9枚）と、真ん中1枚待ちのストレートドロー（4枚）では完成しやすさが全然違います。当たりが少ないドローに大きなBetで付き合うことが、フロップで一番お金が漏れるパターンの一つです。",
    beginnerTakeaway:
      "「ドローだから追う」ではなく、当たりの枚数を数える。4枚待ちに大きく払わない。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "fl-beginner-006",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "flop",
    stackDepthBb: 100,
    heroPosition: "CO",
    heroPositionLabel: "CO（カットオフ）",
    heroHand: "A9s",
    displayCards: ["A♣", "9♣"],
    boardCards: ["A♥", "J♦", "4♠"],
    actionHistoryLabel: "あなたがCOでRaise、BBがCall。あなたのBetにBBが大きくRaise",
    actionSteps: [
      { street: "preflop", actions: [["あなたCO", "Raise"], ["BB", "Call"]] },
      { street: "flop", actions: [["あなた", "Bet"], ["BB", "Raise（大きく）"]] },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "fold",
    acceptableActions: ["fold"],
    focusTag: "top_pair_discipline",
    mistakeName: "トップペア離せない",
    primaryMistakeTag: "dominated_hand",
    mistakeTags: ["トップペア離せない", "キッカー軽視"],
    wrongActionExplanations: {
      call: "Aが当たっているのに、と思う場面ですが、キッカーが9では相手のAJ・AK・AQに負けています。大きなRaiseはまさにその強い手のサインになりやすいです。",
      raise: "キッカーの弱いトップペアで反撃すると、負けている時ほど大きく払うことになります。初心者のうちは素直に引きましょう。",
    },
    explanationSimple:
      "Aは当たっていますが、キッカーが9と弱いです。あなたのBetに大きくRaiseしてくる相手は、より強いAや2ペア以上を持っていることが多いです。",
    explanationDetailed:
      "トップペアは「そこそこ強い手」であって「絶対の手」ではありません。特にCheckからの大きなRaiseは強さのサインです。負けている時に大きく払い、勝っている時は少ししか取れない——この非対称に気づくことが脱初心者の一歩です。",
    beginnerTakeaway:
      "弱いキッカーのトップペアで、大きなRaiseに突っ込まない。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "fl-beginner-007",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "flop",
    stackDepthBb: 100,
    heroPosition: "BB",
    heroPositionLabel: "BB（ビッグブラインド）",
    heroHand: "QJs",
    displayCards: ["Q♠", "J♠"],
    boardCards: ["Q♦", "J♥", "5♣"],
    actionHistoryLabel: "BTNのRaiseにBBのあなたがCall。あなたのCheckにBTNがBet",
    actionSteps: [
      { street: "preflop", actions: [["BTN", "Raise"], ["あなたBB", "Call"]] },
      { street: "flop", actions: [["あなた", "Check"], ["BTN", "Bet"]] },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "raise",
    acceptableActions: ["raise"],
    focusTag: "value_raise",
    mistakeName: "強い手で弱気",
    primaryMistakeTag: "initiative",
    mistakeTags: ["強い手で弱気", "スロープレイ"],
    wrongActionExplanations: {
      fold: "これは明らかに降りすぎです。2ペアはこのボードでほぼ最強クラスの手です。",
      call: "強い手を隠したい気持ちは分かりますが、Callだけだと相手のオーバーカードやドローに安く逆転のチャンスを与えます。せっかくの大当たりでポットが育ちません。",
    },
    explanationSimple:
      "QとJの2ペアで、このボードではほぼ最強です。相手がBetしてくれたなら、Raiseでポットを大きくしにいくのが基本です。",
    explanationDetailed:
      "強い手のスロープレイは、初心者が思うほど得をしません。相手がKやAを引いて逆転する回を安く許し、勝った回のポットは小さいままです。大当たりの回にどれだけ取れるかが収支を決めます。",
    beginnerTakeaway:
      "2ペア以上の大当たりは隠さない。Raiseでポットを育てる。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "fl-beginner-008",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "flop",
    stackDepthBb: 100,
    heroPosition: "BTN",
    heroPositionLabel: "BTN（ボタン）",
    heroHand: "A9s",
    displayCards: ["A♠", "9♠"],
    boardCards: ["K♦", "9♣", "3♥"],
    actionHistoryLabel: "あなたがBTNでRaise、BBがCall。フロップでBBはCheck",
    actionSteps: [
      { street: "preflop", actions: [["あなたBTN", "Raise"], ["BB", "Call"]] },
      { street: "flop", actions: [["BB", "Check"]] },
    ],
    options: ["check", "bet"],
    recommendedAction: "check",
    acceptableActions: ["check"],
    focusTag: "pot_control",
    mistakeName: "何でもベット",
    primaryMistakeTag: "too_aggressive",
    mistakeTags: ["何でもベット", "ポットコントロール不足"],
    wrongActionExplanations: {
      bet: "当たったら必ずBet、になっています。真ん中のペアでBetすると、あなたに勝っている手（Kのペアなど）はついてきて、負けている手は降りる、という損な形になりやすいです。",
    },
    explanationSimple:
      "9のペアは「そこそこの手」です。ここでBetしてもKを持つ相手からしか呼ばれにくいので、Checkでポットを小さく保ち、安く勝負するのが基本です。",
    explanationDetailed:
      "Betには「価値を取る」か「降ろす」かの目的が要ります。真ん中のペアはどちらの目的にも中途半端です。中くらいの手では中くらいのポットで戦う——これがポットコントロールの考え方です。",
    beginnerTakeaway:
      "当たり方が中くらいなら、いつもBetしない。Checkでポットを抑える選択を持つ。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "fl-beginner-009",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "flop",
    stackDepthBb: 100,
    heroPosition: "BB",
    heroPositionLabel: "BB（ビッグブラインド）",
    heroHand: "65s",
    displayCards: ["6♥", "5♥"],
    boardCards: ["A♦", "K♣", "8♠"],
    actionHistoryLabel: "BTNのRaiseにBBのあなたがCall。フロップであなたから行動",
    actionSteps: [
      { street: "preflop", actions: [["BTN", "Raise"], ["あなたBB", "Call"]] },
      { street: "flop", text: "あなたから行動" },
    ],
    options: ["check", "bet"],
    recommendedAction: "check",
    acceptableActions: ["check"],
    focusTag: "bluff_discipline",
    mistakeName: "焦りブラフ",
    primaryMistakeTag: "too_aggressive",
    mistakeTags: ["焦りブラフ", "取り返しベット"],
    wrongActionExplanations: {
      bet: "外れたから奪い取ろう、は焦りです。AとKのボードはRaiseした相手にこそ当たりやすく、ブラフが一番効きにくい場面です。",
    },
    explanationSimple:
      "完全に外れていますが、ここで無理にBetする必要はありません。AとKが出たボードは、Raiseした相手の方が当たっていることが多いからです。",
    explanationDetailed:
      "ブラフは「相手が降りそうな場面」でやるから効きます。相手の得意なボードで外れた時にBetするのは、取り返したい気持ちが先行したただの高いブラフです。まずはCheckして、安く終わらせましょう。",
    beginnerTakeaway:
      "外れた時に取り返しのBetをしない。相手に有利なボードではおとなしくCheck。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "fl-beginner-010",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "flop",
    stackDepthBb: 100,
    heroPosition: "BTN",
    heroPositionLabel: "BTN（ボタン）",
    heroHand: "AKs",
    displayCards: ["A♥", "K♥"],
    boardCards: ["8♠", "5♦", "2♣"],
    actionHistoryLabel: "あなたがBTNでRaise、BBがCall。フロップでBBはCheck",
    actionSteps: [
      { street: "preflop", actions: [["あなたBTN", "Raise"], ["BB", "Call"]] },
      { street: "flop", actions: [["BB", "Check"]] },
    ],
    options: ["check", "bet"],
    recommendedAction: "bet",
    acceptableActions: ["bet"],
    focusTag: "c_bet",
    mistakeName: "主導権の使い忘れ",
    primaryMistakeTag: "too_passive",
    mistakeTags: ["主導権の使い忘れ", "諦めが早い"],
    wrongActionExplanations: {
      check: "外れた＝諦める、は早すぎます。あなたはRaiseで入った側で、AとKという一番強い2枚も持っています。小さくBetすれば相手の外れた手を降ろせます。",
    },
    explanationSimple:
      "ペアはできていませんが、あなたはRaiseで入った側で、相手もこの低いボードには外れていることが多いです。小さめのBetで取り切りにいくのが基本です。",
    explanationDetailed:
      "さっきの「焦りブラフ」との違いは立場とボードです。ここではあなたがRaiseした側で、8-5-2のような低いボードは相手のCallする手に当たりにくい形です。主導権がある時の小さな継続ベットは、ブラフというより基本の攻めです。",
    beginnerTakeaway:
      "Raiseで入った側なら、低いボードでは外れていても小さくBetして取り切る。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "tn-beginner-001",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "turn",
    stackDepthBb: 100,
    heroPosition: "BTN",
    heroPositionLabel: "BTN（ボタン）",
    heroHand: "AJo",
    displayCards: ["A♠", "J♦"],
    boardCards: ["9♦", "4♣", "2♥", "J♠"],
    actionHistoryLabel: "あなたがBTNでRaise、BBがCall。フロップはあなたがBet、BBがCall。ターンでBBはCheck",
    actionSteps: [
      { street: "preflop", actions: [["あなたBTN", "Raise"], ["BB", "Call"]] },
      { street: "flop", actions: [["あなた", "Bet"], ["BB", "Call"]] },
      { street: "turn", actions: [["BB", "Check"]] },
    ],
    options: ["check", "bet"],
    recommendedAction: "bet",
    acceptableActions: ["bet"],
    focusTag: "turn_value",
    mistakeName: "当たったのにチェック",
    primaryMistakeTag: "too_passive",
    mistakeTags: ["当たったのにチェック", "価値の取り逃し"],
    wrongActionExplanations: {
      check: "ターンでJが落ちてトップペア最強キッカーになりました。ここでCheckすると、せっかく強くなった手の価値をまた取り逃します。",
    },
    explanationSimple:
      "ターンでJが来て、Aキッカー付きのトップペアになりました。相手がCheckしてきたなら、続けてBetして価値を取りにいくのが基本です。",
    explanationDetailed:
      "フロップで当てて、ターンでさらに強くなった時ほどBetを忘れがちです。強くなった実感がある時こそ、機械的にBetする習慣をつけましょう。",
    beginnerTakeaway:
      "ターンで手が強くなったら、フロップと同じようにBetを続ける。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "tn-beginner-002",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "turn",
    stackDepthBb: 100,
    heroPosition: "BB",
    heroPositionLabel: "BB（ビッグブラインド）",
    heroHand: "KTs",
    displayCards: ["K♥", "T♥"],
    boardCards: ["K♦", "7♣", "3♠", "2♦"],
    actionHistoryLabel: "BTNのRaiseにBBのあなたがCall。フロップはあなたのCheckにBTNがBet、あなたがCall。ターンであなたのCheckにBTNがポットと同じ大きさをBet",
    actionSteps: [
      { street: "preflop", actions: [["BTN", "Raise"], ["あなたBB", "Call"]] },
      { street: "flop", actions: [["あなた", "Check"], ["BTN", "Bet"], ["あなた", "Call"]] },
      { street: "turn", actions: [["あなた", "Check"], ["BTN", "Bet（ポット大）"]] },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "call",
    acceptableActions: ["call"],
    focusTag: "barrel_defense",
    mistakeName: "怖がりフォールド",
    primaryMistakeTag: "too_tight",
    mistakeTags: ["怖がりフォールド", "バレルに弱い"],
    wrongActionExplanations: {
      fold: "これは降りすぎです。Kのトップペアに強いキッカーが付いた手を、ブランクなターンで簡単に手放す必要はありません。",
      raise: "反撃するほどの根拠はありません。まずは相手の手を見ながらCallで対応する基本形を覚えましょう。",
    },
    explanationSimple:
      "Kのトップペアに強いキッカーが付いた、そこそこ強い手です。ターンのカードも危険なものではないので、Callして次のカードを見るのが基本です。",
    explanationDetailed:
      "2回目のBet（バレル）が来ると降りたくなるのは自然な反応ですが、キッカーの強いトップペアは十分に戦える手です。ボードが変わっていないかだけ確認して、Callを続けます。",
    beginnerTakeaway:
      "危険なカードが来ていないターンでは、強めのトップペアをむやみに降りない。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "tn-beginner-003",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "turn",
    stackDepthBb: 100,
    heroPosition: "BB",
    heroPositionLabel: "BB（ビッグブラインド）",
    heroHand: "QQ",
    displayCards: ["Q♠", "Q♣"],
    boardCards: ["9♥", "5♥", "2♣", "6♥"],
    actionHistoryLabel: "COのRaiseにBBのあなたがCall。フロップはあなたのCheckにCOがBet、あなたがCall。ターンであなたのCheckにCOがBet",
    actionSteps: [
      { street: "preflop", actions: [["CO", "Raise"], ["あなたBB", "Call"]] },
      { street: "flop", actions: [["あなた", "Check"], ["CO", "Bet"], ["あなた", "Call"]] },
      { street: "turn", actions: [["あなた", "Check"], ["CO", "Bet"]] },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "call",
    acceptableActions: ["call"],
    focusTag: "scare_card",
    mistakeName: "スケアカードに屈する",
    primaryMistakeTag: "too_tight",
    mistakeTags: ["スケアカードに屈する", "怖がりフォールド"],
    wrongActionExplanations: {
      fold: "ハートが3枚に増えたのは怖い変化ですが、それだけでQQを降りるのは早すぎます。相手の手の多くはまだフラッシュを完成させていません。",
      raise: "怖いボードで反撃するのはリスクが高いです。まずはCallで様子を見る基本形で十分です。",
    },
    explanationSimple:
      "ハートが3枚並んで見た目は怖いですが、相手が必ずフラッシュを持っているわけではありません。QQはまだ十分に戦える手です。",
    explanationDetailed:
      "「怖いカードが落ちた＝即降りる」は初心者が過剰に反応しがちなポイントです。フラッシュが完成する組み合わせは相手の手の一部でしかなく、Betのサイズや相手の傾向も合わせて考える必要があります。まずは根拠なく降りない癖をつけます。",
    beginnerTakeaway:
      "怖いカードが1枚落ちただけで、強い手を自動的に降りない。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "tn-beginner-004",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "turn",
    stackDepthBb: 100,
    heroPosition: "BTN",
    heroPositionLabel: "BTN（ボタン）",
    heroHand: "ATs",
    displayCards: ["A♥", "T♥"],
    boardCards: ["K♥", "8♥", "3♣", "4♠"],
    actionHistoryLabel: "あなたがBTNでRaise、BBがCall。フロップはBBのCheckにあなたがBet、BBがCall。ターンでBBはCheck",
    actionSteps: [
      { street: "preflop", actions: [["あなたBTN", "Raise"], ["BB", "Call"]] },
      { street: "flop", actions: [["BB", "Check"], ["あなた", "Bet"], ["BB", "Call"]] },
      { street: "turn", actions: [["BB", "Check"]] },
    ],
    options: ["check", "bet"],
    recommendedAction: "bet",
    acceptableActions: ["bet"],
    focusTag: "semi_bluff",
    mistakeName: "主導権の使い忘れ",
    primaryMistakeTag: "too_passive",
    mistakeTags: ["主導権の使い忘れ", "ドロー放置"],
    wrongActionExplanations: {
      check: "強い役はまだ完成していませんが、ナッツフラッシュドローを持ったまま無料でCheckするのはもったいないです。Betすれば相手を降ろせる可能性もあり、外れても次のハートで完成します。",
    },
    explanationSimple:
      "ハートの最強ドローを持っています。まだ完成していませんが、Betすれば相手が降りることもあり、Callされても次のカードでフラッシュが狙えます。",
    explanationDetailed:
      "強いドローでBetすることを「セミブラフ」と呼びます。当たっていなくても、相手を降ろせる可能性と、Callされても後で完成する可能性の両方を持てるため、Checkで様子見するより攻めた方が得なことが多いです。",
    beginnerTakeaway:
      "強いドローでは、Checkで無料進行にせずBetでプレッシャーをかける。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "tn-beginner-005",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "turn",
    stackDepthBb: 100,
    heroPosition: "CO",
    heroPositionLabel: "CO（カットオフ）",
    heroHand: "A9o",
    displayCards: ["A♣", "9♦"],
    boardCards: ["A♠", "J♦", "6♣", "3♠"],
    actionHistoryLabel: "あなたがCOでRaise、BBがCall。フロップはBBのCheckにあなたがBet、BBがCall。ターンであなたがBetすると、BBが大きくRaise",
    actionSteps: [
      { street: "preflop", actions: [["あなたCO", "Raise"], ["BB", "Call"]] },
      { street: "flop", actions: [["BB", "Check"], ["あなた", "Bet"], ["BB", "Call"]] },
      { street: "turn", actions: [["あなた", "Bet"], ["BB", "Raise（大きく）"]] },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "fold",
    acceptableActions: ["fold"],
    focusTag: "top_pair_discipline",
    mistakeName: "トップペア離せない",
    primaryMistakeTag: "dominated_hand",
    mistakeTags: ["トップペア離せない", "キッカー軽視"],
    wrongActionExplanations: {
      call: "Aのペアは当たっていますが、キッカーが9と弱いです。フロップ・ターンと連続でついてきた相手の大きなRaiseは、より強いAや2ペア以上のサインになりやすいです。",
      raise: "弱いキッカーのトップペアで反撃するのは危険です。相手の大きなRaiseに対しては降りる基本を優先しましょう。",
    },
    explanationSimple:
      "Aは当たっていますが、キッカーが9と弱く、相手のターンでの大きなRaiseは強い手のサインです。ここは素直に降ります。",
    explanationDetailed:
      "同じ「トップペア」でも、フロップの小さなRaiseとターンの大きなRaiseでは意味が違います。ストリートが進むほど、大きなアクションは相手の本当の強さを反映しやすくなります。弱いキッカーのトップペアで最後まで付き合わない判断が大事です。",
    beginnerTakeaway:
      "ストリートが進むほど、相手の大きなアクションは信じる。弱いキッカーのトップペアでは特に。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "tn-beginner-006",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "turn",
    stackDepthBb: 100,
    heroPosition: "BTN",
    heroPositionLabel: "BTN（ボタン）",
    heroHand: "JTs",
    displayCards: ["J♠", "T♠"],
    boardCards: ["K♦", "8♣", "7♥", "2♣"],
    actionHistoryLabel: "COのRaiseにBTNのあなたがCall。フロップはCOがBet、あなたがCall。ターンでCOがBet",
    actionSteps: [
      { street: "preflop", actions: [["CO", "Raise"], ["あなたBTN", "Call"]] },
      { street: "flop", actions: [["CO", "Bet"], ["あなた", "Call"]] },
      { street: "turn", actions: [["CO", "Bet"]] },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "fold",
    acceptableActions: ["fold"],
    focusTag: "busted_draw",
    mistakeName: "何もないのに粘る",
    primaryMistakeTag: "too_loose",
    mistakeTags: ["何もないのに粘る", "ドロー切れ"],
    wrongActionExplanations: {
      call: "フロップのストレートドローはターンで外れ、当たりが一切ない状態です。ここでCallし続けるのは、ただお金を捨てるのに近いです。",
      raise: "何もない手でのRaiseは無理があります。まずは外れたら素直に降りる基本を徹底しましょう。",
    },
    explanationSimple:
      "ストレートドローは完成せず、ペアもありません。ターンで当たりがなくなった時点で、これ以上追う理由はありません。",
    explanationDetailed:
      "ドローは「完成するかもしれない」間だけ価値があります。外れが確定した後にCallし続けるのは、フロップでの「ドロー過信」と同じ形の失敗がターンでも起きているということです。当たりがなくなったら、迷わず降ります。",
    beginnerTakeaway:
      "ドローが外れたら、それ以降は当たりがないただの弱い手として扱う。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "tn-beginner-007",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "turn",
    stackDepthBb: 100,
    heroPosition: "BB",
    heroPositionLabel: "BB（ビッグブラインド）",
    heroHand: "QJs",
    displayCards: ["Q♠", "J♠"],
    boardCards: ["Q♦", "J♥", "5♣", "J♣"],
    actionHistoryLabel: "BTNのRaiseにBBのあなたがCall。フロップはあなたのCheckにBTNがBet、あなたがCall。ターンであなたのCheckにBTNがBet",
    actionSteps: [
      { street: "preflop", actions: [["BTN", "Raise"], ["あなたBB", "Call"]] },
      { street: "flop", actions: [["あなた", "Check"], ["BTN", "Bet"], ["あなた", "Call"]] },
      { street: "turn", actions: [["あなた", "Check"], ["BTN", "Bet"]] },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "raise",
    acceptableActions: ["raise"],
    focusTag: "value_raise",
    mistakeName: "強い手で弱気",
    primaryMistakeTag: "initiative",
    mistakeTags: ["強い手で弱気", "スロープレイ"],
    wrongActionExplanations: {
      fold: "これは明らかに降りすぎです。フルハウス級の手を、相手のBetで手放してはいけません。",
      call: "ここまで来て強い手を隠す必要はありません。Callだけだとポットが大きく育たず、最大限の価値を取り損ねます。",
    },
    explanationSimple:
      "QとJのフルハウスに近い大当たりです。相手がBetしてきたなら、Raiseでポットを大きくして最大限の価値を取りにいきます。",
    explanationDetailed:
      "ターンまで来て役が完成した大当たりをただCallするのは、フロップの「強い手で弱気」と同じ失敗です。ストリートが進むほど残りのアクションは少なくなるため、大当たりの時こそRaiseでポットにChipを積み増します。",
    beginnerTakeaway:
      "ターンで役が完成する大当たりは、Callで済ませずRaiseで取りにいく。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "tn-beginner-008",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "turn",
    stackDepthBb: 100,
    heroPosition: "BTN",
    heroPositionLabel: "BTN（ボタン）",
    heroHand: "A9s",
    displayCards: ["A♠", "9♠"],
    boardCards: ["K♦", "9♣", "3♥", "6♠"],
    actionHistoryLabel: "あなたがBTNでRaise、BBがCall。フロップはBBのCheckにあなたがBet、BBがCall。ターンでBBはCheck",
    actionSteps: [
      { street: "preflop", actions: [["あなたBTN", "Raise"], ["BB", "Call"]] },
      { street: "flop", actions: [["BB", "Check"], ["あなた", "Bet"], ["BB", "Call"]] },
      { street: "turn", actions: [["BB", "Check"]] },
    ],
    options: ["check", "bet"],
    recommendedAction: "check",
    acceptableActions: ["check"],
    focusTag: "pot_control",
    mistakeName: "何でもベット",
    primaryMistakeTag: "too_aggressive",
    mistakeTags: ["何でもベット", "ポットコントロール不足"],
    wrongActionExplanations: {
      bet: "9のペアは中くらいの強さのままです。ここでもBetを続けると、勝っている時は呼ばれず、負けている時（Kのペアなど）だけ呼ばれる損な形になりやすいです。",
    },
    explanationSimple:
      "9のペアは中くらいの手のままです。ターンでもう一段Betを重ねるより、Checkでポットを抑えて安全に進めるのが基本です。",
    explanationDetailed:
      "フロップの「何でもBet」と同じ考え方がターンにも当てはまります。中くらいの手は、ストリートを重ねるほどポットコントロールの重要性が増します。強くない手でポットを膨らませすぎない判断を続けます。",
    beginnerTakeaway:
      "中くらいの手は、ターンでも無理にBetを重ねない。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "tn-beginner-009",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "turn",
    stackDepthBb: 100,
    heroPosition: "BB",
    heroPositionLabel: "BB（ビッグブラインド）",
    heroHand: "65s",
    displayCards: ["6♥", "5♥"],
    boardCards: ["A♦", "K♣", "8♠", "2♥"],
    actionHistoryLabel: "BTNのRaiseにBBのあなたがCall。フロップ・ターンともにCheck-Checkで、ターンであなたから行動",
    actionSteps: [
      { street: "preflop", actions: [["BTN", "Raise"], ["あなたBB", "Call"]] },
      { street: "flop", actions: [["両者", "Check"]] },
      { street: "turn", actions: [["両者", "Check"]] },
    ],
    options: ["check", "bet"],
    recommendedAction: "check",
    acceptableActions: ["check"],
    focusTag: "bluff_discipline",
    mistakeName: "焦りブラフ",
    primaryMistakeTag: "too_aggressive",
    mistakeTags: ["焦りブラフ", "取り返しベット"],
    wrongActionExplanations: {
      bet: "完全に外れた手で、相手が2回Checkしたからといって急に攻める理由はありません。根拠のないBetは、ただの高いブラフです。",
    },
    explanationSimple:
      "何も当たっていません。相手が2回Checkしていても、それだけでBetする根拠にはなりません。ここはCheckでおとなしく進めます。",
    explanationDetailed:
      "「相手が弱そうだからブラフする」は一見それらしく聞こえますが、根拠が弱いブラフは長期的にお金を失います。ブラフには「相手が降りやすいボード」「自分の手がその強い手に見える」といった具体的な理由が必要です。理由がなければCheckが基本です。",
    beginnerTakeaway:
      "「相手が弱そう」だけを理由にBetしない。ブラフには具体的な理由が要る。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "tn-beginner-010",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "turn",
    stackDepthBb: 100,
    heroPosition: "CO",
    heroPositionLabel: "CO（カットオフ）",
    heroHand: "TT",
    displayCards: ["T♠", "T♣"],
    boardCards: ["9♦", "4♣", "2♥", "7♠"],
    actionHistoryLabel: "あなたがCOでRaise、BBがCall。フロップはBBのCheckにあなたがBet、BBがCall。ターンであなたがBetすると、BBがCall",
    actionSteps: [
      { street: "preflop", actions: [["あなたCO", "Raise"], ["BB", "Call"]] },
      { street: "flop", actions: [["BB", "Check"], ["あなた", "Bet"], ["BB", "Call"]] },
      { street: "turn", actions: [["あなた", "Bet"], ["BB", "Call"]] },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "call",
    acceptableActions: ["call"],
    focusTag: "overplay_one_pair",
    mistakeName: "ワンペアで反撃",
    primaryMistakeTag: "too_aggressive",
    mistakeTags: ["ワンペアで反撃", "自分でポットを膨らませる"],
    wrongActionExplanations: {
      fold: "これは降りすぎです。オーバーペアはこのボードでまだ十分に強い手で、相手はCallしただけです。",
      raise: "ここでさらにRaiseする必要はありません。相手はCallしただけで、弱い手も残っている段階です。自分から大きなポットを作りにいくと、負けている時に大きく損します。",
    },
    explanationSimple:
      "TTはこのボードで上位に来るオーバーペアです。相手はCallしただけなので、さらにRaiseで反撃するほどの根拠はまだありません。次のリバーで判断すれば十分です。",
    explanationDetailed:
      "強い手だからといって、毎回自分からRaiseで大きくする必要はありません。相手がCallしているだけの段階では、まだ弱い手も混ざっています。無理に自分でポットを膨らませると、実は負けている時に払う額も一緒に増えてしまいます。",
    beginnerTakeaway:
      "相手がCallしているだけの段階で、強い手を無理にRaiseで大きくしない。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "rv-beginner-001",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "river",
    stackDepthBb: 100,
    heroPosition: "BTN",
    heroPositionLabel: "BTN（ボタン）",
    heroHand: "AJo",
    displayCards: ["A♠", "J♦"],
    boardCards: ["9♦", "4♣", "2♥", "J♠", "6♣"],
    actionHistoryLabel: "あなたがBTNでRaise、BBがCall。フロップ・ターンともにあなたがBet、BBがCall。リバーでBBはCheck",
    actionSteps: [
      { street: "preflop", actions: [["あなたBTN", "Raise"], ["BB", "Call"]] },
      { street: "flop", actions: [["あなた", "Bet"], ["BB", "Call"]] },
      { street: "turn", actions: [["あなた", "Bet"], ["BB", "Call"]] },
      { street: "river", actions: [["BB", "Check"]] },
    ],
    options: ["check", "bet"],
    recommendedAction: "bet",
    acceptableActions: ["bet"],
    focusTag: "thin_value",
    mistakeName: "薄いバリュー逃し",
    primaryMistakeTag: "too_passive",
    mistakeTags: ["薄いバリュー逃し", "価値の取り逃し"],
    wrongActionExplanations: {
      check: "トップペア最強キッカーは、最後まで受け身になる理由がありません。ここでCheckすると、呼んでくれるはずの弱い手からお金を取り損ねます。",
    },
    explanationSimple:
      "Aキッカー付きのトップペアです。相手はここまで2回Callしていて、弱いペアやAの弱いキッカーを持っている可能性が十分あります。最後まで小さくBetして価値を取りにいきます。",
    explanationDetailed:
      "「薄いバリューベット」とは、絶対の自信はないけれど相手の弱い手からもう一段取れる場面でのBetです。降ろされたら降ろされたでよく、呼ばれたら勝てる場面が多いなら、Checkで終わらせるより小さくBetする方が長期的に得です。",
    beginnerTakeaway:
      "最後まで自分が優勢そうなら、Checkで終わらせず小さくBetして取りにいく。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "rv-beginner-002",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "river",
    stackDepthBb: 100,
    heroPosition: "BTN",
    heroPositionLabel: "BTN（ボタン）",
    heroHand: "JTs",
    displayCards: ["J♠", "T♠"],
    boardCards: ["K♦", "8♣", "7♥", "2♣", "4♦"],
    actionHistoryLabel: "COのRaiseにBTNのあなたがCall。フロップ・ターンでドローを追ったが外れ、リバーでCOがBet",
    actionSteps: [
      { street: "preflop", actions: [["CO", "Raise"], ["あなたBTN", "Call"]] },
      { street: "flop", text: "ドローを追う形に" },
      { street: "turn", text: "ドローを追ったがまだ外れたまま" },
      { street: "river", actions: [["CO", "Bet"]] },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "fold",
    acceptableActions: ["fold"],
    focusTag: "busted_draw",
    mistakeName: "何もないのに粘る",
    primaryMistakeTag: "too_loose",
    mistakeTags: ["何もないのに粘る", "最後まで祈る"],
    wrongActionExplanations: {
      call: "ドローは完全に外れ、ペアすらありません。ここでCallしても勝てる可能性はほぼないので、負けを確定させる高いCallになります。",
      raise: "何もない手でリバーにブラフRaiseするのは、根拠なく大金を賭けるのと同じです。フロップ・ターンでも取れていない主導権を、リバーで急に取り返すのは無理があります。",
    },
    explanationSimple:
      "役は何も完成しませんでした。ショーダウンで勝てる可能性がほぼない以上、Callする理由がありません。素直に降ります。",
    explanationDetailed:
      "リバーは最後のカードなので、ドローの「まだ望みがある」状態が終わる場所です。何も完成しなかった時にCallし続けるのは、シンプルにお金を失う行動です。ショーダウンで勝てる手があるかを、リバーでは必ず確認しましょう。",
    beginnerTakeaway:
      "リバーで何も完成しなかったら、勝てる見込みがあるかを確認してから判断する。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "rv-beginner-003",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "river",
    stackDepthBb: 100,
    heroPosition: "BB",
    heroPositionLabel: "BB（ビッグブラインド）",
    heroHand: "T9s",
    displayCards: ["T♥", "9♥"],
    boardCards: ["A♦", "8♣", "3♠", "T♦", "2♣"],
    actionHistoryLabel: "BTNのRaiseにBBのあなたがCall。フロップはあなたのCheckにBTNがBet、あなたがCall。ターンはCheck-Check。リバーであなたのCheckにBTNが小さめにBet",
    actionSteps: [
      { street: "preflop", actions: [["BTN", "Raise"], ["あなたBB", "Call"]] },
      { street: "flop", actions: [["あなた", "Check"], ["BTN", "Bet"], ["あなた", "Call"]] },
      { street: "turn", actions: [["両者", "Check"]] },
      { street: "river", actions: [["あなた", "Check"], ["BTN", "Bet（小さめ）"]] },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "call",
    acceptableActions: ["call"],
    focusTag: "bluff_catch",
    mistakeName: "ブラフキャッチ拒否",
    primaryMistakeTag: "too_tight",
    mistakeTags: ["ブラフキャッチ拒否", "ポットオッズ軽視"],
    wrongActionExplanations: {
      fold: "Tのミドルペアだけなので不安になりますが、この小さいBetサイズなら必要な勝率はかなり低くて済みます。ターンをCheckで流した相手が、リバーだけ急に強くなったとは限りません。",
      raise: "ミドルペアで反撃するのはやりすぎです。ここはCallで十分に元が取れます。",
    },
    explanationSimple:
      "強い手ではありませんが、相手のBetが小さいので、必要な勝率もそれほど高くありません。ターンをCheckで流した相手の手も広いため、Callで十分に見合います。",
    explanationDetailed:
      "「ブラフキャッチ」とは、自分の手が特別強くなくても、相手のブラフに勝てる可能性があるためにCallする考え方です。ポットに対してBetが小さいほど、必要な勝率は下がります。ターンでCheckした相手が、リバーだけ急に強い手になったとは限らない、という読みも大事な材料です。",
    beginnerTakeaway:
      "Betが小さい時は、強くない手でもポットオッズを見てCallを検討する。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "rv-beginner-004",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "river",
    stackDepthBb: 100,
    heroPosition: "BB",
    heroPositionLabel: "BB（ビッグブラインド）",
    heroHand: "QJs",
    displayCards: ["Q♠", "J♠"],
    boardCards: ["Q♦", "J♥", "5♣", "J♦", "5♠"],
    actionHistoryLabel: "BTNのRaiseにBBのあなたがCall。フロップ・ターンともにあなたのCheckにBTNがBet、あなたがCall。リバーでBTNはCheck",
    actionSteps: [
      { street: "preflop", actions: [["BTN", "Raise"], ["あなたBB", "Call"]] },
      { street: "flop", actions: [["あなた", "Check"], ["BTN", "Bet"], ["あなた", "Call"]] },
      { street: "turn", actions: [["あなた", "Check"], ["BTN", "Bet"], ["あなた", "Call"]] },
      { street: "river", actions: [["BTN", "Check"]] },
    ],
    options: ["check", "bet"],
    recommendedAction: "bet",
    acceptableActions: ["bet"],
    focusTag: "value_the_nuts",
    mistakeName: "強い手で弱気",
    primaryMistakeTag: "initiative",
    mistakeTags: ["強い手で弱気", "スロープレイ"],
    wrongActionExplanations: {
      check: "フルハウスというほぼ最強の役ができています。相手がCheckしてきた今こそ、最後にもう一段Betして価値を取り切る場面です。",
    },
    explanationSimple:
      "QとJのフルハウスで、この場面ではほぼ負けません。相手がCheckしてきたなら、リバーでもBetして最後まで価値を取りにいきます。",
    explanationDetailed:
      "リバーは最後のBetチャンスです。ここでCheckすると、相手からお金を取れる機会が完全になくなります。大当たりの手ほど、「もう十分勝っているから」とCheckで終わらせず、最後まで機械的にBetする習慣が収支を大きく変えます。",
    beginnerTakeaway:
      "リバーは最後のチャンス。大当たりの手は必ずBetして終える。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "rv-beginner-005",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "river",
    stackDepthBb: 100,
    heroPosition: "SB",
    heroPositionLabel: "SB（スモールブラインド）",
    heroHand: "K9o",
    displayCards: ["K♣", "9♦"],
    boardCards: ["Q♦", "8♣", "3♠", "5♥", "2♣"],
    actionHistoryLabel: "COのRaiseにSBのあなたがCall。フロップ・ターン・リバーとCheck-Betが続き、COが一貫してBet",
    actionSteps: [
      { street: "preflop", actions: [["CO", "Raise"], ["あなたSB", "Call"]] },
      { street: "flop", actions: [["あなた", "Check"], ["CO", "Bet"], ["あなた", "Call"]] },
      { street: "turn", actions: [["あなた", "Check"], ["CO", "Bet"], ["あなた", "Call"]] },
      { street: "river", actions: [["CO", "Bet"]] },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "fold",
    acceptableActions: ["fold"],
    focusTag: "hope_call",
    mistakeName: "祈りコール",
    primaryMistakeTag: "too_loose",
    mistakeTags: ["祈りコール", "ポットオッズ無視"],
    wrongActionExplanations: {
      call: "Kハイという、役なしに近い手です。「もしかしたら」でCallするのは、根拠のない祈りに近いCallです。相手は3回連続でBetしており、強い手のサインが揃っています。",
      raise: "役なしに近い手でRaiseするのは無理があります。まずは根拠のないCallをやめることが先です。",
    },
    explanationSimple:
      "Kハイのノーペアです。相手は3回連続でBetしていて、これはかなり強い手のサインです。勝てる根拠がないままCallするのはやめましょう。",
    explanationDetailed:
      "「もしかしたらブラフかも」という気持ちだけでCallするのが祈りCallです。ブラフキャッチには、相手のBetサイズやここまでの流れから「降りやすい理由」が必要です。理由がないまま毎回祈ってCallすると、長期的に大きく負けます。",
    beginnerTakeaway:
      "「もしかしたら」だけでCallしない。降りる理由が説明できるかを確認する。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "rv-beginner-006",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "river",
    stackDepthBb: 100,
    heroPosition: "BTN",
    heroPositionLabel: "BTN（ボタン）",
    heroHand: "ATs",
    displayCards: ["A♥", "T♥"],
    boardCards: ["K♥", "8♥", "3♣", "4♠", "9♣"],
    actionHistoryLabel: "あなたがBTNでRaise、BBがCall。フロップはBBのCheckにあなたがBet、BBがCall。ターンはCheck-Check。リバーでBBはCheck",
    actionSteps: [
      { street: "preflop", actions: [["あなたBTN", "Raise"], ["BB", "Call"]] },
      { street: "flop", actions: [["BB", "Check"], ["あなた", "Bet"], ["BB", "Call"]] },
      { street: "turn", actions: [["両者", "Check"]] },
      { street: "river", actions: [["BB", "Check"]] },
    ],
    options: ["check", "bet"],
    recommendedAction: "bet",
    acceptableActions: ["bet"],
    focusTag: "river_bluff",
    mistakeName: "主導権の使い忘れ",
    primaryMistakeTag: "too_passive",
    mistakeTags: ["主導権の使い忘れ", "ブラフを打てない"],
    wrongActionExplanations: {
      check: "ハートのフラッシュドローは外れましたが、あなたはフロップで主導権を取った側で、ハートを1枚持っているためフラッシュを完成させにくいのも自分自身です。相手がここまで弱く見せている以上、Betで降ろせる可能性があります。",
    },
    explanationSimple:
      "役は完成しませんでしたが、あなたはフロップでBetした側です。相手はターンもリバーもCheckしていて弱そうに見えるため、ここでBetすれば降りてくれる可能性があります。",
    explanationDetailed:
      "勝てる役がない時でも、それだけで自動的にCheckが正解になるわけではありません。ここまでの主導権と、相手が繰り返しCheckしている弱さのサインが揃っている時は、ブラフとしてBetする価値があります。ただし理由のないブラフ（焦りブラフ）とは違い、具体的な根拠があることが条件です。",
    beginnerTakeaway:
      "自分が主導権を持ち、相手が弱そうな時は、外れていてもBetを検討する。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "rv-beginner-007",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "river",
    stackDepthBb: 100,
    heroPosition: "CO",
    heroPositionLabel: "CO（カットオフ）",
    heroHand: "AA",
    displayCards: ["A♠", "A♦"],
    boardCards: ["9♥", "8♥", "7♥", "6♣", "5♥"],
    actionHistoryLabel: "あなたがCOでRaise、BBがCall。フロップ・ターンともにBBのCheckにあなたがBet、BBがCall。リバーであなたがBetすると、BBが大きくオーバーベットでRaise",
    actionSteps: [
      { street: "preflop", actions: [["あなたCO", "Raise"], ["BB", "Call"]] },
      { street: "flop", actions: [["BB", "Check"], ["あなた", "Bet"], ["BB", "Call"]] },
      { street: "turn", actions: [["BB", "Check"], ["あなた", "Bet"], ["BB", "Call"]] },
      { street: "river", actions: [["あなた", "Bet"], ["BB", "Raise（オーバーベット）"]] },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "fold",
    acceptableActions: ["fold"],
    focusTag: "overbet_scare_river",
    mistakeName: "警告サイン無視",
    primaryMistakeTag: "too_loose",
    mistakeTags: ["警告サイン無視", "オーバーペア過信"],
    wrongActionExplanations: {
      call: "AAはプリフロップでは最強でしたが、このボードはストレートもフラッシュも両方できています。ポットよりさらに大きなオーバーベットRaiseは、初心者のうちは危険サインとしてそのまま受け取るべきです。",
      raise: "この場面でさらに反撃するのは、ほぼ確実に負けている状況に追加でお金を払う形になります。",
    },
    explanationSimple:
      "手札のAAだけを見ればとても強い手ですが、ボードにはストレートもフラッシュも完成しています。相手の大きなオーバーベットRaiseは、その両方のどちらかを持っているサインとして扱うべきです。",
    explanationDetailed:
      "「オーバーペア過信」は、プリフロップの手の強さの記憶に引きずられて、ボードの危険な変化を軽視してしまう初心者ミスです。特にオーバーベット（ポットより大きいBet）は、初心者のうちは素直に強い手のサインとして受け取り、Foldを選ぶ方が長期的には安定します。",
    beginnerTakeaway:
      "ボードにストレート・フラッシュが両方完成し、かつ相手がオーバーベットしてきたら、AAでも降りる勇気を持つ。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "rv-beginner-008",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "river",
    stackDepthBb: 100,
    heroPosition: "BB",
    heroPositionLabel: "BB（ビッグブラインド）",
    heroHand: "A5s",
    displayCards: ["A♦", "5♦"],
    boardCards: ["K♣", "9♦", "4♠", "T♣", "2♥"],
    actionHistoryLabel: "BTNのRaiseにBBのあなたがCall。フロップ・ターンはCheck-Check。リバーであなたのCheckにBTNがかなり小さくBet",
    actionSteps: [
      { street: "preflop", actions: [["BTN", "Raise"], ["あなたBB", "Call"]] },
      { street: "flop", actions: [["両者", "Check"]] },
      { street: "turn", actions: [["両者", "Check"]] },
      { street: "river", actions: [["あなた", "Check"], ["BTN", "Bet（かなり小さめ）"]] },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "call",
    acceptableActions: ["call"],
    focusTag: "small_bet_call",
    mistakeName: "怖がりフォールド",
    primaryMistakeTag: "too_tight",
    mistakeTags: ["怖がりフォールド", "小さいBetを警戒しすぎ"],
    wrongActionExplanations: {
      fold: "Aハイのノーペアで不安になりますが、このBetサイズはかなり小さいです。必要な勝率が低いため、弱い手でも十分にCallが見合います。",
      raise: "Aハイのノーペアで反撃する根拠はありません。まずは小さいBetへの正しいCall判断を覚えましょう。",
    },
    explanationSimple:
      "強い手ではありませんが、相手のBetがかなり小さいので、必要な勝率も低く済みます。フロップ・ターンとCheckを続けた相手が、リバーだけ急に強い手というのは考えにくいです。",
    explanationDetailed:
      "Betのサイズが小さいほど、Callに必要な勝率は下がります。相手がここまでCheckを続けていたことも合わせて考えると、これは典型的な「安いから守れる」場面です。ハンドの強さだけでなく、Betの値段とセットで判断する習慣をつけます。",
    beginnerTakeaway:
      "相手のBetが小さい時は、弱い手でも降りすぎない。値段とハンドの強さをセットで見る。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "rv-beginner-009",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "river",
    stackDepthBb: 100,
    heroPosition: "BB",
    heroPositionLabel: "BB（ビッグブラインド）",
    heroHand: "65s",
    displayCards: ["6♥", "5♥"],
    boardCards: ["A♦", "K♣", "8♠", "2♥", "Q♠"],
    actionHistoryLabel: "BTNのRaiseにBBのあなたがCall。フロップ・ターンともにCheck-Check。リバーであなたから行動",
    actionSteps: [
      { street: "preflop", actions: [["BTN", "Raise"], ["あなたBB", "Call"]] },
      { street: "flop", actions: [["両者", "Check"]] },
      { street: "turn", actions: [["両者", "Check"]] },
      { street: "river", text: "あなたから行動" },
    ],
    options: ["check", "bet"],
    recommendedAction: "check",
    acceptableActions: ["check"],
    focusTag: "no_story_bluff",
    mistakeName: "焦りブラフ",
    primaryMistakeTag: "too_aggressive",
    mistakeTags: ["焦りブラフ", "ストーリーがないブラフ"],
    wrongActionExplanations: {
      bet: "ここまでCheckを続けてきたあなたが、リバーで急にBetしても説得力がありません。相手からすれば「なぜ急に強くなったのか」の理由が見えないブラフです。",
    },
    explanationSimple:
      "何も当たっていませんが、フロップ・ターンとCheckを続けてきた自分が、最後だけBetしても相手には不自然に見えます。ここはCheckで終えるのが基本です。",
    explanationDetailed:
      "ブラフが効くかどうかは、自分のここまでのアクションが「その強い手らしく見えるか」（ストーリーと呼びます）に大きく左右されます。ずっとCheckしてきた手が最後だけBetするのは、ストーリーとして矛盾しており、相手にも見抜かれやすいです。ストーリーが作れない時はブラフしないのが基本です。",
    beginnerTakeaway:
      "ここまでのアクションと矛盾するブラフは打たない。ストーリーが作れる時だけ攻める。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "rv-beginner-010",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "river",
    stackDepthBb: 100,
    heroPosition: "CO",
    heroPositionLabel: "CO（カットオフ）",
    heroHand: "99",
    displayCards: ["9♠", "9♣"],
    boardCards: ["9♦", "K♣", "4♠", "K♦", "2♣"],
    actionHistoryLabel: "あなたがCOでRaise、BBがCall。フロップ・ターンともにBBのCheckにあなたがBet、BBがCall。リバーであなたがBetすると、BBがCall",
    actionSteps: [
      { street: "preflop", actions: [["あなたCO", "Raise"], ["BB", "Call"]] },
      { street: "flop", actions: [["BB", "Check"], ["あなた", "Bet"], ["BB", "Call"]] },
      { street: "turn", actions: [["BB", "Check"], ["あなた", "Bet"], ["BB", "Call"]] },
      { street: "river", actions: [["あなた", "Bet"], ["BB", "Call"]] },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "call",
    acceptableActions: ["call"],
    focusTag: "scare_card_confidence",
    mistakeName: "怖がりフォールド",
    primaryMistakeTag: "too_tight",
    mistakeTags: ["怖がりフォールド", "自分のフルハウスを疑う"],
    wrongActionExplanations: {
      fold: "9のフルハウス（KKより上位）という非常に強い手を、相手のCallだけを見て降りるのは降りすぎです。相手はCallしただけで、Raiseしてきたわけではありません。",
      raise: "すでにあなたがBetしてBBがCallした後です。ここでさらに反撃する場面ではなく、まずは相手の出方を受け止めます。",
    },
    explanationSimple:
      "99でフルハウスという非常に強い手です。相手はCallしただけなので、Foldを考える必要はありません。落ち着いて結果を受け止めます。",
    explanationDetailed:
      "ボードにKKのペアが並ぶと不安になりますが、自分の手がフルハウスとして上位であることを常に確認しましょう。相手がRaiseしてきたなら再考の余地がありますが、Callしただけの場面で自分から降りるのは典型的な降りすぎです。",
    beginnerTakeaway:
      "自分の役がボード上でどのくらい強いかを確認してから怖がる。Callされただけで降りない。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "rv-beginner-011",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "river",
    stackDepthBb: 40,
    heroPosition: "BTN",
    heroPositionLabel: "BTN（ボタン）",
    heroHand: "KQo",
    displayCards: ["K♠", "Q♦"],
    boardCards: ["K♦", "9♣", "4♠", "2♥", "7♦"],
    actionHistoryLabel:
      "あなたがBTNでRaise、BBがCall。フロップ・ターンはBBのCheckにあなたがBet、BBがCall。リバーであなたのBetに、スタックが浅いBBが残り全部でオールインしてきた",
    actionSteps: [
      { street: "preflop", actions: [["あなたBTN", "Raise"], ["BB", "Call"]] },
      { street: "flop", actions: [["BB", "Check"], ["あなた", "Bet"], ["BB", "Call"]] },
      { street: "turn", actions: [["BB", "Check"], ["あなた", "Bet"], ["BB", "Call"]] },
      { street: "river", actions: [["あなた", "Bet"], ["BB", "オールイン（スタック浅め）"]] },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "call",
    acceptableActions: ["call"],
    focusTag: "allin_pot_odds",
    mistakeName: "ブラフキャッチ拒否",
    primaryMistakeTag: "too_tight",
    mistakeTags: ["ブラフキャッチ拒否", "オールインへの恐怖"],
    wrongActionExplanations: {
      fold: "オールインという言葉だけで降りるのは早いです。相手はスタックが浅く、ポットオッズも良いので、トップペア良いキッカーなら受けて立てる場面です。",
      raise: "すでに相手が残りチップを全部出しています。これ以上Raiseする対象がなく、意味のないアクションです。",
    },
    explanationSimple:
      "相手はスタックが浅く、オールインの額もそこまで大きくありません。トップペアの良いキッカーがあれば、ポットオッズを考えてCallが基本です。",
    explanationDetailed:
      "オールインという言葉は迫力がありますが、大事なのは金額とポットの大きさの比率です。スタックが浅い相手の小さめのオールインは、大きなBetに見えて実際はポットオッズが良いことがよくあります。「オールイン」という響きだけで判断せず、必要勝率を計算する癖をつけましょう。",
    beginnerTakeaway:
      "オールインでも、金額とポットオッズを見てから判断する。響きだけで降りない。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "rv-beginner-012",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "river",
    stackDepthBb: 35,
    heroPosition: "BB",
    heroPositionLabel: "BB（ビッグブラインド）",
    heroHand: "JJ",
    displayCards: ["J♠", "J♦"],
    boardCards: ["J♣", "4♦", "9♠", "2♦", "6♣"],
    actionHistoryLabel:
      "COのRaiseにBBのあなたがCall。フロップ・ターンともにあなたのCheckにCOもCheck。リバーであなたのCheckに、スタックが浅いCOが残り全部でオールインしてきた",
    actionSteps: [
      { street: "preflop", actions: [["CO", "Raise"], ["あなたBB", "Call"]] },
      { street: "flop", actions: [["あなた", "Check"], ["CO", "Check"]] },
      { street: "turn", actions: [["あなた", "Check"], ["CO", "Check"]] },
      { street: "river", actions: [["あなた", "Check"], ["CO", "オールイン（スタック浅め）"]] },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "call",
    acceptableActions: ["call"],
    focusTag: "allin_overfold",
    mistakeName: "オールイン思考停止",
    primaryMistakeTag: "too_tight",
    mistakeTags: ["オールイン思考停止", "相手の弱さを無視"],
    wrongActionExplanations: {
      fold: "「オールイン＝絶対に強い」と思い込んでいます。相手はフロップ・ターンとずっとCheckで弱さを見せていました。あなたはJのセットというかなり強い手です。",
      raise: "相手はすでに残りチップを全部出しています。これ以上Raiseする対象がありません。",
    },
    explanationSimple:
      "相手はフロップ・ターンでずっとCheckしていました。急にリバーだけオールインしても、実際に強い手である可能性はそれほど高くありません。あなたはJのセットで十分に受けて立てます。",
    explanationDetailed:
      "オールインという言葉に反応して機械的に降りるのは、初心者が非常にやりがちなミスです。相手のここまでの弱いアクション（ずっとCheck）と、自分の手の強さ（セット）をセットで考えると、Foldする理由がありません。オールインは「強い手のことが多い」だけで「常に強い」わけではないことを覚えておきましょう。",
    beginnerTakeaway:
      "オールインという言葉だけで降りない。相手のそれまでの行動と自分の手の強さを必ず確認する。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "rv-beginner-013",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "river",
    stackDepthBb: 100,
    heroPosition: "CO",
    heroPositionLabel: "CO（カットオフ）",
    heroHand: "AQo",
    displayCards: ["A♠", "Q♦"],
    boardCards: ["A♦", "8♣", "3♠", "K♥", "5♠"],
    actionHistoryLabel:
      "あなたがCOでRaise、BTNがCall。フロップ・ターンはBTNのCheckにあなたがBet、BTNがCall。リバーであなたのBetに、BTNがポットの2倍以上の大きさでオールインしてきた",
    actionSteps: [
      { street: "preflop", actions: [["あなたCO", "Raise"], ["BTN", "Call"]] },
      { street: "flop", actions: [["BTN", "Check"], ["あなた", "Bet"], ["BTN", "Call"]] },
      { street: "turn", actions: [["BTN", "Check"], ["あなた", "Bet"], ["BTN", "Call"]] },
      { street: "river", actions: [["あなた", "Bet"], ["BTN", "オールイン（2倍以上）"]] },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "fold",
    acceptableActions: ["fold"],
    focusTag: "size_tell",
    mistakeName: "サイズ不一致無視",
    primaryMistakeTag: "too_loose",
    mistakeTags: ["サイズ不一致無視", "トップペア過信"],
    wrongActionExplanations: {
      call: "急にポットの2倍を超えるオールインが来ています。これまでのBetサイズと比べて明らかに不自然な大きさで、非常に強い手のサインです。トップペアでは受けきれません。",
      raise: "相手はすでに全部のチップを出しています。反撃する対象がありません。",
    },
    explanationSimple:
      "ここまでの流れと比べて、急にポットの2倍を超える極端な大きさのオールインが来ています。サイズの急な変化は、初心者でも見抜きやすい強い手のサインです。トップペアでは受け止めきれません。",
    explanationDetailed:
      "相手のBetサイズがそれまでの流れと大きく変わる時は、警告サインとして受け取ります。特にリバーでの急なオーバーベット・オールインは、フルハウスやフラッシュなど、自分より上位の役を持っている可能性が高いです。トップペア程度の手では、サイズの変化を無視してCallすると大きく負けます。",
    beginnerTakeaway:
      "Betサイズが急に変わったら警戒する。トップペアでは大きすぎるオールインを受け止めない。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "rv-beginner-014",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "river",
    stackDepthBb: 100,
    heroPosition: "BTN",
    heroPositionLabel: "BTN（ボタン）",
    heroHand: "88",
    displayCards: ["8♠", "8♦"],
    boardCards: ["8♣", "8♥", "K♣", "K♦", "2♥"],
    actionHistoryLabel:
      "あなたがBTNでRaise、BBがCall。フロップ・ターンともにBBのCheckにあなたがBet、BBがCall。リバーであなたがCheckすると、BBが小さめにBet",
    actionSteps: [
      { street: "preflop", actions: [["あなたBTN", "Raise"], ["BB", "Call"]] },
      { street: "flop", actions: [["BB", "Check"], ["あなた", "Bet"], ["BB", "Call"]] },
      { street: "turn", actions: [["BB", "Check"], ["あなた", "Bet"], ["BB", "Call"]] },
      { street: "river", actions: [["あなた", "Check"], ["BB", "Bet（小さめ）"]] },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "raise",
    acceptableActions: ["raise"],
    focusTag: "allin_value_max",
    mistakeName: "強い手で弱気",
    primaryMistakeTag: "initiative",
    mistakeTags: ["強い手で弱気", "最大価値の取り逃し"],
    wrongActionExplanations: {
      fold: "あなたは8のフォーカードという、ほぼ負けようのない最強クラスの手です。降りる理由が一切ありません。",
      call: "Callで済ませると、相手からもう一段お金を取れるチャンスを逃します。ここまで来たら残りのチップを全部使ってでも取りにいく場面です。",
    },
    explanationSimple:
      "8のフォーカードは、このボードではほぼ負けません。相手が小さくBetしてきたので、Callで終わらせず、オールインまでRaiseして最大限に価値を取りにいきます。",
    explanationDetailed:
      "非常に強い手が完成した時ほど、初心者は「降ろされたら嫌だ」とCallで様子を見がちです。しかし負けようのない手であれば、降ろされる心配より取り損ねる心配をすべきです。相手が弱い手でもう一段お金を出してくれる可能性がある限り、大きく反撃して最大価値を狙います。",
    beginnerTakeaway:
      "ほぼ負けない手が完成したら、Callで満足せずオールインまで含めて最大価値を取りにいく。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "rv-beginner-015",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "river",
    stackDepthBb: 100,
    heroPosition: "BB",
    heroPositionLabel: "BB（ビッグブラインド）",
    heroHand: "AKo",
    displayCards: ["A♣", "K♦"],
    boardCards: ["A♠", "K♣", "7♦", "2♠", "9♥"],
    actionHistoryLabel:
      "BTNのRaiseにBBのあなたがCall。フロップ・ターンともにあなたのCheckにBTNがBet、あなたがCall。リバーであなたがCheckすると、BTNが小さめにBet",
    actionSteps: [
      { street: "preflop", actions: [["BTN", "Raise"], ["あなたBB", "Call"]] },
      { street: "flop", actions: [["あなた", "Check"], ["BTN", "Bet"], ["あなた", "Call"]] },
      { street: "turn", actions: [["あなた", "Check"], ["BTN", "Bet"], ["あなた", "Call"]] },
      { street: "river", actions: [["あなた", "Check"], ["BTN", "Bet（小さめ）"]] },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "call",
    acceptableActions: ["call"],
    focusTag: "overvalue_allin",
    mistakeName: "オーバーバリュー",
    primaryMistakeTag: "too_aggressive",
    mistakeTags: ["オーバーバリュー", "価値の取りすぎ"],
    wrongActionExplanations: {
      fold: "トップ2ペアはこのボードでかなり強い部類です。相手の小さいBetに対して降りる理由はありません。",
      raise: "強い手ですが最強ではありません。ここでオールインまでRaiseすると、あなたに負けている弱い手はすべて降り、勝っている手（セットやフルハウス）にだけ呼ばれる形になり、損をしやすいです。",
    },
    explanationSimple:
      "トップ2ペアは強い手ですが、ボード上にはフルハウスやセットの可能性も残っています。相手の小さいBetに対しては、オールインまでRaiseせず、Callで受け止めるのが基本です。",
    explanationDetailed:
      "強い手ができると「もっと取りたい」という気持ちが出ますが、Raiseには「自分より弱い手を降ろし、自分より強い手だけを呼び込む」という損な非対称性が生まれることがあります。トップ2ペアのようにナッツではない手では、相手の小さいBetをそのままCallする方が、平均的には得をします。",
    beginnerTakeaway:
      "強いがナッツではない手では、小さいBetにオールインで反撃しない。Callで十分なことが多い。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "rv-beginner-016",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "river",
    stackDepthBb: 100,
    heroPosition: "SB",
    heroPositionLabel: "SB（スモールブラインド）",
    heroHand: "KJo",
    displayCards: ["K♠", "J♦"],
    boardCards: ["9♦", "6♣", "2♠", "T♥", "4♣"],
    actionHistoryLabel:
      "BTNのRaiseにSBのあなたがCall。フロップ・ターンともにあなたのCheckにBTNがBet、あなたがCall。リバーであなたのCheckに、BTNが大きくオールイン",
    actionSteps: [
      { street: "preflop", actions: [["BTN", "Raise"], ["あなたSB", "Call"]] },
      { street: "flop", actions: [["あなた", "Check"], ["BTN", "Bet"], ["あなた", "Call"]] },
      { street: "turn", actions: [["あなた", "Check"], ["BTN", "Bet"], ["あなた", "Call"]] },
      { street: "river", actions: [["あなた", "Check"], ["BTN", "オールイン"]] },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "fold",
    acceptableActions: ["fold"],
    focusTag: "hopeless_call",
    mistakeName: "祈りコール",
    primaryMistakeTag: "too_loose",
    mistakeTags: ["祈りコール", "根拠のないコール"],
    wrongActionExplanations: {
      call: "K・Jのハイカードだけでは、ショーダウンでもほぼ勝てません。ここまで連続してBetしてきた相手に、根拠なくCallするのは典型的な「祈りCall」です。",
      raise: "何も当たっていない手で反撃するのは無理があります。ここは素直に降ります。",
    },
    explanationSimple:
      "ペアも役も何もない、ハイカードだけの手です。相手はフロップからリバーまで一貫してBetし続けています。ここでCallする根拠がありません。",
    explanationDetailed:
      "「もしかしたら勝っているかも」という祈りだけでCallするのは、初心者が長期的にお金を失う一番の原因の一つです。相手の一貫したBetの流れと、自分の手の弱さを冷静に見比べれば、Foldが明確な答えです。",
    beginnerTakeaway:
      "根拠のない「かもしれない」でCallしない。自分の手の強さと相手の流れを見比べる。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "rv-beginner-017",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "river",
    stackDepthBb: 100,
    heroPosition: "HJ",
    heroPositionLabel: "HJ（中盤寄りのポジション）",
    heroHand: "QTs",
    displayCards: ["Q♥", "T♥"],
    boardCards: ["Q♦", "8♣", "4♠", "2♦", "6♣"],
    actionHistoryLabel:
      "あなたがHJでRaise、BBがCall。フロップ・ターンともにBBのCheckにあなたがBet、BBがCall。リバーであなたから行動する番",
    actionSteps: [
      { street: "preflop", actions: [["あなたHJ", "Raise"], ["BB", "Call"]] },
      { street: "flop", actions: [["BB", "Check"], ["あなた", "Bet"], ["BB", "Call"]] },
      { street: "turn", actions: [["BB", "Check"], ["あなた", "Bet"], ["BB", "Call"]] },
      { street: "river", text: "あなたから行動する番" },
    ],
    options: ["check", "bet"],
    recommendedAction: "bet",
    acceptableActions: ["bet"],
    focusTag: "thin_value",
    mistakeName: "薄いバリュー逃し",
    primaryMistakeTag: "too_passive",
    mistakeTags: ["薄いバリュー逃し", "勝ち切れる手を疑う"],
    wrongActionExplanations: {
      check:
        "トップペアで良いキッカーがあり、相手はここまでCallを続けています。ショーダウンに行く前に、小さくBetしてもう一段お金を取りにいく場面です。",
    },
    explanationSimple:
      "トップペアで悪くないキッカーがあり、相手はずっとCallしてきました。ここでCheckして終えるより、小さくBetして弱い手からもお金を取りにいくのが基本です。",
    explanationDetailed:
      "「絶対の自信がないからCheck」は初心者にありがちですが、相手がここまでCallし続けているなら、自分より弱いペアやハイカードを持っている可能性が十分あります。小さいBetなら、降ろされても失う額は少なく、呼ばれれば得をします。これが薄いバリューベットの考え方です。",
    beginnerTakeaway:
      "そこそこ強い手で相手がCallし続けているなら、Checkで終えず小さくBetする。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "rv-beginner-018",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "river",
    stackDepthBb: 100,
    heroPosition: "BB",
    heroPositionLabel: "BB（ビッグブラインド）",
    heroHand: "TT",
    displayCards: ["T♣", "T♦"],
    boardCards: ["K♠", "7♦", "4♣", "J♥", "3♠"],
    actionHistoryLabel:
      "COのRaiseにBBのあなたがCall。フロップはあなたのCheckにCOがBet、あなたがCall。ターンは両者Check。リバーであなたのCheckに、COが小さめにBet",
    actionSteps: [
      { street: "preflop", actions: [["CO", "Raise"], ["あなたBB", "Call"]] },
      { street: "flop", actions: [["あなた", "Check"], ["CO", "Bet"], ["あなた", "Call"]] },
      { street: "turn", actions: [["両者", "Check"]] },
      { street: "river", actions: [["あなた", "Check"], ["CO", "Bet（小さめ）"]] },
    ],
    options: ["fold", "call", "raise"],
    recommendedAction: "call",
    acceptableActions: ["call"],
    focusTag: "bluff_catch_small",
    mistakeName: "ブラフキャッチ拒否",
    primaryMistakeTag: "too_tight",
    mistakeTags: ["ブラフキャッチ拒否", "負けを恐れすぎる"],
    wrongActionExplanations: {
      fold: "TTはこのボードでは強くはありませんが、相手のBetは小さく、ターンでCheckを挟んでいることから最強クラスの手は少なめです。ポットオッズを考えるとCallに見合います。",
      raise: "ミドルペアでRaiseすると、あなたに勝っている手にだけ呼ばれ、負けている手はすべて降ります。ここはCallで十分です。",
    },
    explanationSimple:
      "TTは強い手ではありませんが、相手のBetが小さく、ターンで一度Checkを挟んでいるため、最強の手ばかりとは限りません。ポットオッズを考えれば、Callして受けて立つ場面です。",
    explanationDetailed:
      "ブラフキャッチの基本は、「自分の手の強さ」ではなく「相手のBetサイズと、ここまでの流れ」で判断することです。小さいBetほど、相手がブラフや薄いバリューで打っている可能性が上がり、必要勝率が下がります。強い手ではなくても、条件がそろえばCallが正解になります。",
    beginnerTakeaway:
      "自分の手の強さだけで判断しない。Betのサイズと相手の流れを見て、ポットオッズで決める。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "rv-beginner-019",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "river",
    stackDepthBb: 100,
    heroPosition: "CO",
    heroPositionLabel: "CO（カットオフ）",
    heroHand: "A5s",
    displayCards: ["A♠", "5♠"],
    boardCards: ["K♠", "7♠", "2♠", "9♥", "4♦"],
    actionHistoryLabel:
      "あなたがCOでRaise、BBがCall。フロップはBBのCheckにあなたがBet、BBがCall。ターンはBBのCheckにあなたがBet、BBがCall。リバーであなたから行動する番",
    actionSteps: [
      { street: "preflop", actions: [["あなたCO", "Raise"], ["BB", "Call"]] },
      { street: "flop", actions: [["BB", "Check"], ["あなた", "Bet"], ["BB", "Call"]] },
      { street: "turn", actions: [["BB", "Check"], ["あなた", "Bet"], ["BB", "Call"]] },
      { street: "river", text: "あなたから行動する番" },
    ],
    options: ["check", "bet"],
    recommendedAction: "bet",
    acceptableActions: ["bet"],
    focusTag: "nut_value",
    mistakeName: "当たったのにチェック",
    primaryMistakeTag: "too_passive",
    mistakeTags: ["当たったのにチェック", "ナッツ級を隠す"],
    wrongActionExplanations: {
      check:
        "エースハイのフラッシュが完成しています。これはこのボードでほぼ最強クラスの手です。Checkで隠すと、相手からお金を取れるはずの回を逃します。",
    },
    explanationSimple:
      "エースハイのフラッシュが完成した、このボードではほぼ最強の手です。Checkで終わらせず、Betして最後まで価値を取りにいきます。",
    explanationDetailed:
      "最後のカードで役が完成した時ほど、初心者は「もう十分勝っているから」とCheckで済ませがちです。しかし相手がここまでCallし続けてきたなら、最後のBetにも付き合ってくれる可能性が十分あります。強い手ができた回にこそ、しっかりBetしてポットを最大化しましょう。",
    beginnerTakeaway:
      "リバーで役が完成したら、Checkで隠さずBetして最後まで価値を取る。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
  {
    id: "rv-beginner-020",
    level: "beginner",
    gameType: "cash",
    tableSize: "standard",
    street: "river",
    stackDepthBb: 100,
    heroPosition: "BTN",
    heroPositionLabel: "BTN（ボタン）",
    heroHand: "76s",
    displayCards: ["7♣", "6♣"],
    boardCards: ["A♦", "K♠", "J♥", "3♣", "8♦"],
    actionHistoryLabel:
      "あなたがBTNでRaise、BBがCall。フロップ・ターンともにBBのCheckにあなたがBet、BBがCall。リバーであなたから行動する番",
    actionSteps: [
      { street: "preflop", actions: [["あなたBTN", "Raise"], ["BB", "Call"]] },
      { street: "flop", actions: [["BB", "Check"], ["あなた", "Bet"], ["BB", "Call"]] },
      { street: "turn", actions: [["BB", "Check"], ["あなた", "Bet"], ["BB", "Call"]] },
      { street: "river", text: "あなたから行動する番" },
    ],
    options: ["check", "bet"],
    recommendedAction: "check",
    acceptableActions: ["check"],
    focusTag: "no_story_bluff",
    mistakeName: "焦りブラフ",
    primaryMistakeTag: "too_aggressive",
    mistakeTags: ["焦りブラフ", "取り返しベット"],
    wrongActionExplanations: {
      bet: "何も当たっておらず、これ以上Betしても相手が降りる理由がありません。A・K・Jが並ぶボードで、ここまでCallしてきた相手はある程度の手を持っている可能性が高いです。",
    },
    explanationSimple:
      "完全に外れています。A・K・Jのボードでここまでずっとついてきた相手が、最後だけ簡単に降りてくれるとは考えにくいです。ここは無理に取り返そうとせず、Checkで終わります。",
    explanationDetailed:
      "ブラフは「相手が降りそうな理由がある時」だけ効果的です。相手が2ストリートもCallしているのに、こちらが何もない手で最後にBetしても、説得力のあるストーリーになりません。損を取り返したい気持ちが先行したブラフは、ただ高くつくだけです。",
    beginnerTakeaway:
      "相手が最後までついてきているのに、無理に取り返しのBetをしない。",
    sourceType: "manual",
    sourceRef: SOURCE_REF,
    confidence: "medium",
    reviewStatus: "draft",
    version: 1,
    toneLevel: "firm",
  },
];

const state = {
  screen: "start",
  currentIndex: 0,
  selectedAction: null,
  activeQuestions: [],
  sessionRecords: [],
  drillStreet: "preflop",
};

function loadRecords() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveRecord(record) {
  const records = loadRecords();
  records.push(record);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

function clearRecords() {
  localStorage.removeItem(STORAGE_KEY);
  state.sessionRecords = [];
  render();
}

function getIncorrectRecords(records = loadRecords()) {
  return records.filter((record) => !record.isCorrect);
}

function countByMistake(records) {
  return records.reduce((acc, record) => {
    if (!record.mistakeName) return acc;
    acc[record.mistakeName] = (acc[record.mistakeName] || 0) + 1;
    return acc;
  }, {});
}

function getTopMistakes(records = getIncorrectRecords()) {
  const counts = countByMistake(records);
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);
}

function getAccuracy(records = loadRecords()) {
  if (!records.length) return 0;
  const correct = records.filter((record) => record.isCorrect).length;
  return Math.round((correct / records.length) * 100);
}

function actionLabel(action) {
  return ACTION_LABELS[action] || action;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function annotateTerms(value) {
  return escapeHtml(value).replace(
    GLOSSARY_PATTERN,
    (term) =>
      `<button type="button" class="term-link" data-action="show-term" data-term="${term}">${term}</button>`,
  );
}

function createElement(tag, className, textContent) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (textContent) el.textContent = textContent;
  return el;
}

function showTermPopup(term) {
  closeTermPopup();
  const description = GLOSSARY[term];
  if (!description) return;

  const overlay = createElement("div", "term-overlay");

  const backdrop = createElement("div", "term-backdrop");
  backdrop.dataset.action = "close-term";

  const sheet = createElement("div", "term-sheet");
  sheet.setAttribute("role", "dialog");
  sheet.setAttribute("aria-modal", "true");
  sheet.setAttribute("aria-label", `用語解説: ${term}`);

  const header = createElement("div", "term-sheet-header");
  header.appendChild(createElement("p", "callout-title", "用語解説"));
  header.appendChild(createElement("strong", "", term));

  const closeButton = createElement("button", "secondary-button", "閉じる");
  closeButton.dataset.action = "close-term";

  sheet.appendChild(header);
  sheet.appendChild(createElement("p", "term-sheet-body", description));
  sheet.appendChild(closeButton);

  overlay.appendChild(backdrop);
  overlay.appendChild(sheet);
  document.body.appendChild(overlay);
}

function closeTermPopup() {
  document.querySelector(".term-overlay")?.remove();
}

function renderCards(cards, sizeClass = "") {
  return cards
    .map((card) => {
      const isRed = card.includes("♥") || card.includes("♦");
      return `<span class="card-face ${sizeClass} ${isRed ? "red" : ""}">${escapeHtml(card)}</span>`;
    })
    .join("");
}

function getPositionsBeforeHero(heroPosition) {
  const heroIndex = PREFLOP_ORDER.indexOf(heroPosition);
  if (heroIndex <= 0) return [];
  return PREFLOP_ORDER.slice(0, heroIndex);
}

function makeEmptySeatStates() {
  return POSITION_SEATS.reduce((acc, seat) => {
    acc[seat.key] = {
      state: "waiting",
      label: "未行動",
    };
    return acc;
  }, {});
}

function deriveSeatStates(question) {
  const states = makeEmptySeatStates();
  const label = question.actionHistoryLabel || "";

  states[question.heroPosition] = {
    state: "hero-current",
    label: "あなたの番",
  };

  if (question.street === "preflop") {
    if (label.includes("全員Fold")) {
      getPositionsBeforeHero(question.heroPosition).forEach((position) => {
        states[position] = { state: "folded", label: "Fold済" };
      });
    }

    ["LJ", "HJ", "CO", "BTN", "SB", "BB"].forEach((position) => {
      if (label.includes(`${position}がRaise`) || label.includes(`${position}が小さめにRaise`)) {
        states[position] = { state: "raised", label: "Raise済" };
      }
    });

    ["LJ", "HJ", "CO", "BTN", "SB", "BB"].forEach((position) => {
      if (label.includes(`${position}はFold`) || label.includes(`${position}と`) || label.includes(`と${position}はFold`)) {
        states[position] = { state: "folded", label: "Fold済" };
      }
    });

    if (label.includes("BTNとSBはFold")) {
      states.BTN = { state: "folded", label: "Fold済" };
      states.SB = { state: "folded", label: "Fold済" };
    }

    if (label.includes("BTNはFold")) {
      states.BTN = { state: "folded", label: "Fold済" };
    }

    if (label.includes("SBはFold")) {
      states.SB = { state: "folded", label: "Fold済" };
    }

    states[question.heroPosition] = {
      state: "hero-current",
      label: "あなたの番",
    };

    return states;
  }

  Object.keys(states).forEach((position) => {
    states[position] = { state: "not-in-hand", label: "不参加" };
  });
  states[question.heroPosition] = { state: "hero-current", label: "あなた" };

  ["LJ", "HJ", "CO", "BTN", "SB", "BB"].forEach((position) => {
    if (label.includes(`${position}がCall`) || label.includes(`${position}のあなたがCall`)) {
      states[position] = { state: "called", label: "Call済" };
    }
    if (label.includes(`${position}でRaise`) || label.includes(`${position}のRaise`) || label.includes(`${position}がRaise`)) {
      states[position] = { state: "raised", label: "Raise済" };
    }
    if (label.includes(`${position}はCheck`) || label.includes(`${position}がCheck`)) {
      states[position] = { state: "checked", label: "Check済" };
    }
    if (label.includes(`${position}がBet`) || label.includes(`${position}が半ポットをBet`) || label.includes(`${position}が大きめにBet`)) {
      states[position] = { state: "bet", label: "Bet済" };
    }
  });

  if (label.includes("あなたのCheck")) {
    states[question.heroPosition] = { state: "checked", label: "Check済" };
  }

  if (label.includes("あなたのBet")) {
    states[question.heroPosition] = { state: "bet", label: "Bet済" };
  }

  if (label.includes("あなたがBTNでRaise")) {
    states.BTN = { state: question.heroPosition === "BTN" ? "hero-current" : "raised", label: question.heroPosition === "BTN" ? "あなたの番" : "Raise済" };
    states.BB = label.includes("BBはCheck") ? { state: "checked", label: "Check済" } : { state: "called", label: "Call済" };
  }

  if (label.includes("BBがCall")) {
    states.BB = label.includes("BBはCheck") ? { state: "checked", label: "Check済" } : { state: "called", label: "Call済" };
  }

  if (label.includes("BTNがBet")) {
    states.BTN = { state: "bet", label: "Bet済" };
    states[question.heroPosition] = { state: "hero-current", label: "あなたの番" };
  }

  if (label.includes("COが大きめにBet") || label.includes("COがポットと同じ大きさをBet")) {
    states.CO = { state: "bet", label: "Bet済" };
    states[question.heroPosition] = { state: "hero-current", label: "あなたの番" };
  }

  if (label.includes("BBが大きくRaise")) {
    states.BB = { state: "raised", label: "Raise済" };
    states[question.heroPosition] = { state: "hero-current", label: "あなたの番" };
  }

  if (label.includes("あなたから行動")) {
    states[question.heroPosition] = { state: "hero-current", label: "あなたの番" };
  }

  if (label.includes("BBはCheck")) {
    states.BB = { state: "checked", label: "Check済" };
    if (question.heroPosition === "BTN" || question.heroPosition === "CO") {
      states[question.heroPosition] = { state: "hero-current", label: "あなたの番" };
    }
  }

  return states;
}

function getActionStartText(question) {
  if (question.street === "preflop") {
    return "プリフロップはBBの左隣（この表ではLJ）から時計回りに行動します。";
  }

  return "フロップ以降は、残っているプレイヤーのうちBTNから遠い席から行動します。";
}

function getCurrentActionText(question) {
  if (question.street === "preflop") {
    return "いまはあなたの番です。前に誰がFold/Raiseしたかを見て判断します。";
  }

  if (question.street === "flop") {
    return "いまはフロップの判断です。プリフロップの流れと相手の直前アクションを見て判断します。";
  }

  if (question.street === "turn") {
    return "いまはターンの判断です。ここまでの流れと、新しく開いたターンカードを見て判断します。";
  }

  return "いまはリバーの判断です。最後のカードが開いた後の、最終判断です。";
}

function renderActionLegend() {
  return `
    <div class="action-legend" aria-label="テーブル図の凡例">
      <span><i class="legend-dot hero-current"></i>あなたの番</span>
      <span><i class="legend-dot folded"></i>Fold済</span>
      <span><i class="legend-dot raised"></i>Raise/Bet済</span>
      <span><i class="legend-dot checked"></i>Check済</span>
    </div>
  `;
}

function renderPositionDiagram(question) {
  const seatStates = deriveSeatStates(question);

  return `
    <div class="position-panel" aria-label="ポジション図">
      <div class="panel-section-hidden">
        <div class="position-panel-header">
          <span class="situation-label">テーブルとアクション順</span>
          <span class="position-hint">${streetLabel(question.street)}の基本ルール</span>
        </div>
        <div class="rule-box">
          <p>${escapeHtml(getActionStartText(question))}</p>
          <p>${escapeHtml(getCurrentActionText(question))}</p>
        </div>
      </div>
      ${renderActionLegend()}
      <div class="table-diagram">
        <div class="table-center">
          ${
            question.boardCards
              ? `
          <span>${boardLabel(question.street)}</span>
          <div class="board-cards" aria-label="${boardLabel(question.street)}のボード">${renderCards(question.boardCards, "small")}</div>`
              : `
          <strong>Table</strong>
          <span>${question.street === "preflop" ? "LJから開始" : "BTNから遠い席が先"}</span>`
          }
        </div>
        ${POSITION_SEATS.map((seat) => {
          const isHero = seat.key === question.heroPosition;
          const isButton = seat.key === "BTN";
          const seatState = seatStates[seat.key] || { state: "waiting", label: "未行動" };
          return `
            <div class="seat ${seat.className} ${isHero ? "hero-seat" : ""} seat-state-${seatState.state}">
              ${isButton ? `<span class="dealer-button">D</span>` : ""}
              <strong>${escapeHtml(seat.key)}</strong>
              <span>${escapeHtml(POSITION_LABELS[seat.key])}</span>
              <em>${escapeHtml(seatState.label)}</em>
              ${isHero ? `<div class="seat-cards" aria-label="あなたの手札 ${escapeHtml(question.heroHand)}">${renderCards(question.displayCards, "small")}</div>` : ""}
            </div>
          `;
        }).join("")}
      </div>
      <p class="position-note">まずは「誰がもう降りたか」「誰が賭けたか」「今だれの番か」を図で確認してから選びます。</p>
    </div>
  `;
}

function pickDrillQuestions(street) {
  const pool = questions.filter((question) => question.street === street);
  return [...pool]
    .sort(() => Math.random() - 0.5)
    .slice(0, Math.min(DRILL_SIZE, pool.length));
}

function getActiveQuestions() {
  return state.activeQuestions.length
    ? state.activeQuestions
    : questions.slice(0, Math.min(DRILL_SIZE, questions.length));
}

function streetLabel(street) {
  if (street === "flop") return "Flop";
  if (street === "turn") return "Turn";
  if (street === "river") return "River";
  return "Preflop";
}

function boardLabel(street) {
  if (street === "turn") return "ターン";
  if (street === "river") return "リバー";
  return "フロップ";
}

function actionStepStreetLabel(street) {
  if (street === "flop") return "フロップ";
  if (street === "turn") return "ターン";
  if (street === "river") return "リバー";
  return "プリフロップ";
}

function formatActionStepText(step) {
  if (step.actions && step.actions.length) {
    return step.actions.map(([actor, action]) => `${actor} - ${action}`).join(" / ");
  }
  return step.text || "";
}

function renderActionHistorySteps(question) {
  if (!question.actionSteps || !question.actionSteps.length) {
    return `
      <div class="situation-item">
        <span class="situation-label">前のアクション</span>
        <span class="situation-value">${escapeHtml(question.actionHistoryLabel)}</span>
      </div>
    `;
  }

  return `
    <div class="action-history">
      <span class="situation-label">前のアクション</span>
      <div class="action-history-table">
        ${question.actionSteps
          .map((step) => {
            const isCurrent = step.street === question.street;
            return `
              <div class="action-history-row ${isCurrent ? "is-current" : ""}">
                <span class="action-history-street">${escapeHtml(actionStepStreetLabel(step.street))}</span>
                <span class="action-history-text">${escapeHtml(formatActionStepText(step))}</span>
              </div>
            `;
          })
          .join("")}
      </div>
    </div>
  `;
}

function renderStartScreen() {
  const allRecords = loadRecords();
  const topMistakes = getTopMistakes(getIncorrectRecords(allRecords));
  const total = allRecords.length;
  const accuracy = getAccuracy(allRecords);

  return `
    <section class="screen">
      <div class="topbar">
        <div class="brand">
          <p class="eyebrow">Preflop / Cash / 100BB</p>
          <h1>Poker Decision Trainer</h1>
        </div>
        ${total ? `<button class="ghost-button" data-action="clear-records">記録を消す</button>` : ""}
      </div>

      <div class="panel hero">
        <div class="stack">
          <p class="lead">プリフロップの「なんとなくコール」から、フロップ・ターン・リバーの「当たったのにチェック」「外れたのに粘る」「怖くて降りすぎる」まで、毎回${DRILL_SIZE}問で潰す簡易ドリルです。</p>
          <div class="stats-grid">
            <div class="stat">
              <span class="stat-value">${DRILL_SIZE}</span>
              <span class="stat-label">今日の問題</span>
            </div>
            <div class="stat">
              <span class="stat-value">${total}</span>
              <span class="stat-label">累計回答</span>
            </div>
            <div class="stat">
              <span class="stat-value">${accuracy}%</span>
              <span class="stat-label">累計正答率</span>
            </div>
          </div>
          <div>
            <h2>今日の重点</h2>
            <ul class="tag-list">
              <li class="tag">ポジション無視</li>
              <li class="tag">なんとなくコール</li>
              <li class="tag">ブラインド守りすぎ</li>
            </ul>
          </div>
          <div class="button-row">
            <button class="primary-button" data-action="start-drill" data-street="preflop">プリフロップを練習</button>
            <button class="primary-button" data-action="start-drill" data-street="flop">フロップを練習</button>
            <button class="primary-button" data-action="start-drill" data-street="turn">ターンを練習</button>
            <button class="primary-button" data-action="start-drill" data-street="river">リバーを練習</button>
          </div>
          <p class="footer-note">これは初心者向け学習補助です。利益や完全なGTO精度を保証するものではありません。</p>
        </div>
      </div>

      <div class="panel section">
        <h2>前回までの弱点</h2>
        ${renderTopMistakes(topMistakes)}
      </div>
    </section>
  `;
}

function renderTopMistakes(topMistakes, emptyMessage = "まだ記録がありません。まずは5問だけ触ってみましょう。") {
  if (!topMistakes.length) {
    return `<p class="empty">${escapeHtml(emptyMessage)}</p>`;
  }

  return `
    <div class="summary-grid">
      ${topMistakes
        .map(
          ([name, count]) => `
            <div class="weakness-item">
              <span>${escapeHtml(name)}</span>
              <span>${count}回</span>
            </div>
          `,
        )
        .join("")}
    </div>
  `;
}

function renderDrillScreen() {
  const activeQuestions = getActiveQuestions();
  const question = activeQuestions[state.currentIndex];
  const progress = Math.round(((state.currentIndex + 1) / activeQuestions.length) * 100);
  const selected = state.selectedAction;

  return `
    <section class="screen">
      <div class="panel progress-card">
        <div class="progress-meta">
          <span>問 ${state.currentIndex + 1} / ${activeQuestions.length}</span>
          <span>${streetLabel(question.street)} / Cash / 100BB</span>
        </div>
        <div class="progress-track" aria-hidden="true">
          <div class="progress-fill" style="width: ${progress}%"></div>
        </div>
      </div>

      <div class="panel question-card">
        <div class="condition-line">
          <span class="condition">初心者</span>
          <span class="condition">キャッシュゲーム</span>
          <span class="condition">人数依存少なめ</span>
          <span class="condition">source: ${escapeHtml(question.sourceType)}</span>
          <span class="condition">confidence: ${escapeHtml(question.confidence)}</span>
        </div>

        ${renderPositionDiagram(question)}

        <div class="situation-grid">
          <div class="situation-item">
            <span class="situation-label">ポジション</span>
            <span class="situation-value">${escapeHtml(question.heroPositionLabel)}</span>
          </div>
        </div>

        ${renderActionHistorySteps(question)}

        <div>
          <h2>どうする？</h2>
          <div class="action-grid">
            ${question.options.map((action) => renderActionButton(question, action, selected)).join("")}
          </div>
        </div>
      </div>

      ${selected ? renderFeedback(question, selected) : ""}
    </section>
  `;
}

function renderActionButton(question, action, selected) {
  const isSelected = selected === action;
  const isCorrect = question.acceptableActions.includes(action);
  const classes = ["action-button"];
  if (selected && isCorrect) classes.push("correct-answer");
  if (isSelected) classes.push("selected", isCorrect ? "correct" : "incorrect");
  const actionMeta = ACTION_DESCRIPTIONS[action] || "";
  const resultNote = selected
    ? isCorrect
      ? "正解"
      : isSelected
        ? "あなたの選択"
        : ""
    : "";

  return `
    <button
      class="${classes.join(" ")}"
      data-action="answer"
      data-answer="${action}"
      ${selected ? "disabled" : ""}
    >
      <span>${actionLabel(action)}</span>
      <span class="action-meta">
        <span>${escapeHtml(actionMeta)}</span>
        ${resultNote ? `<strong>${escapeHtml(resultNote)}</strong>` : ""}
      </span>
    </button>
  `;
}

function renderFeedback(question, selected) {
  const isCorrect = question.acceptableActions.includes(selected);
  const selectedLabel = actionLabel(selected);
  const correctLabel = actionLabel(question.recommendedAction);
  const repeatedCount = getMistakeCount(question.mistakeName);
  const wrongText =
    question.wrongActionExplanations[selected] ||
    "この選択は初心者向けの基本方針からは外れます。まずは今回のポイントを1つだけ見直しましょう。";

  return `
    <div class="feedback ${isCorrect ? "" : "incorrect"}">
      <span class="result-pill">${isCorrect ? `正解: ${correctLabel}` : `不正解: ${selectedLabel}`}</span>
      ${
        isCorrect
          ? ""
          : `<div class="correct-answer-box">
              <span>正解</span>
              <strong>${correctLabel}</strong>
              <p>${annotateTerms(actionDescriptionSentence(question.recommendedAction))}</p>
            </div>`
      }
      <div class="callout">
        <p class="callout-title">${isCorrect ? "判断" : repeatedCount >= 2 ? "またこのミスです" : "ミス"}</p>
        <strong>${isCorrect ? "よい判断です。" : escapeHtml(question.mistakeName)}</strong>
      </div>
      <p>${annotateTerms(isCorrect ? question.explanationSimple : wrongText)}</p>
      <div class="takeaway">次に見るポイント: ${annotateTerms(question.beginnerTakeaway)}</div>
      <details>
        <summary>詳しく見る</summary>
        <p>${annotateTerms(question.explanationDetailed)}</p>
      </details>
      <div class="button-row">
        <button class="primary-button" data-action="next-question">
          ${state.currentIndex === getActiveQuestions().length - 1 ? "結果を見る" : "次の問題"}
        </button>
        <button class="secondary-button" data-action="back-start">今日はここまで</button>
      </div>
    </div>
  `;
}

function actionDescriptionSentence(action) {
  if (action === "fold") return "この場面では参加せずに降りるのが基本です。";
  if (action === "call") return "この場面では追加でついていくのが基本です。";
  if (action === "raise") return "この場面ではRaiseして主導権や価値を取りにいくのが基本です。";
  if (action === "check") return "この場面ではBetせず、Checkで様子を見るのが基本です。";
  if (action === "bet") return "この場面では自分からBetするのが基本です。";
  return "この場面ではこのアクションが基本です。";
}

function getMistakeCount(mistakeName) {
  if (!mistakeName) return 0;
  const records = getIncorrectRecords(loadRecords());
  return records.filter((record) => record.mistakeName === mistakeName).length;
}

function renderSummaryScreen() {
  const activeQuestions = getActiveQuestions();
  const correctCount = state.sessionRecords.filter((record) => record.isCorrect).length;
  const topMistakes = getTopMistakes(state.sessionRecords.filter((record) => !record.isCorrect));
  const comment = buildSummaryComment(topMistakes);

  return `
    <section class="screen">
      <div class="topbar">
        <div class="brand">
          <p class="eyebrow">Today's Result</p>
          <h1>今日の結果</h1>
        </div>
      </div>

      <div class="panel hero">
        <div class="stack">
          <div class="stats-grid">
            <div class="stat">
              <span class="stat-value">${correctCount} / ${activeQuestions.length}</span>
              <span class="stat-label">今日の正解</span>
            </div>
            <div class="stat">
              <span class="stat-value">${Math.round((correctCount / activeQuestions.length) * 100)}%</span>
              <span class="stat-label">今日の正答率</span>
            </div>
            <div class="stat">
              <span class="stat-value">${getAccuracy()}%</span>
              <span class="stat-label">累計正答率</span>
            </div>
          </div>

          <div>
            <h2>今日の弱点</h2>
            ${renderTopMistakes(topMistakes, "今日の弱点はありません。かなり良い判断です。")}
          </div>

          <div class="callout">
            <p class="callout-title">コメント</p>
            <p>${annotateTerms(comment)}</p>
          </div>

          <div class="takeaway">次にやる練習: ${annotateTerms(buildNextPractice(topMistakes))}</div>

          <div class="button-row">
            <button class="primary-button" data-action="restart-drill">もう5問</button>
            <button class="secondary-button" data-action="back-start">トップへ戻る</button>
          </div>
        </div>
      </div>
    </section>
  `;
}

function buildSummaryComment(topMistakes) {
  if (!topMistakes.length) {
    return "今日はかなり良い判断です。次は説明を見ずに同じ判断ができるかを確認しましょう。";
  }

  const [name] = topMistakes[0];
  const comments = {
    K持ち過信:
      "強そうに見えるKで参加しすぎる癖が出ています。特に早いポジションでは、もう少し絞る必要があります。",
    なんとなくコール:
      "Callで様子見する癖が出ています。誰も入っていない時は、参加するならRaiseが基本です。",
    ブラインド守りすぎ:
      "ブラインドを払っていることを理由に参加しすぎています。SBでは特に不利な位置から戦うことを忘れないでください。",
    怖がりフォールド:
      "守れる手まで降りる傾向があります。BBでは追加額とハンドの伸びしろをセットで見ましょう。",
    強い手で弱気:
      "強い手をCallにして主導権を逃しています。QQ級の手では、まず価値を取りにいく発想を持ちましょう。",
    A持ち過信:
      "Aがあるだけで参加する癖が出ています。弱いAは、当たった時ほどキッカー負けで苦しくなります。",
    ポジション過信:
      "良いポジションを理由に参加しすぎています。ポジションが良くても、最低クラスの手は捨てます。",
    スーテッド信仰:
      "同じスートというだけで参加する癖が出ています。スーテッドは加点要素であって、参加許可証ではありません。",
    当たったのにチェック:
      "強い手が当たった時にCheckで済ませて、価値を取り逃しています。良い当たりこそBetです。",
    何もないのに粘る:
      "フロップに外れたのに「何か来るかも」でついていく癖が出ています。外れた回に払う額を減らすことが一番の改善です。",
    ポケット過信:
      "ポケットペアを、上のカードが並んだボードでも離せない傾向があります。ペアの価値はボード次第で変わります。",
    ドロー過信:
      "当たりの少ないドローに大きく払いすぎています。追う前にアウツ（当たりの枚数）と値段を数えましょう。",
    トップペア離せない:
      "トップペアを絶対の手として扱っています。キッカーが弱い時の大きなRaiseは危険信号です。",
    何でもベット:
      "当たったら常にBet、になっています。中くらいの手はCheckでポットを抑える選択も覚えましょう。",
    焦りブラフ:
      "外れた時に取り返しのBetが出ています。相手に有利なボードでのブラフは高くつきます。",
    主導権の使い忘れ:
      "Raiseで入ったのに、主導権を使えていません。低いボードや相手が弱く見える場面では、継続ベットやブラフを検討しましょう。",
    スケアカードに屈する:
      "怖いカードが1枚落ちただけで、強い手を降りる癖が出ています。相手の手の一部でしかないことを思い出しましょう。",
    ワンペアで反撃:
      "相手がCallしただけの段階で、ワンペアを無理にRaiseで大きくしています。自分でポットを膨らませすぎない判断も必要です。",
    薄いバリュー逃し:
      "優勢そうな場面でCheckして終わらせる癖が出ています。降ろされてもいいので、小さくBetして取りにいきましょう。",
    ブラフキャッチ拒否:
      "小さいBetにも強くない手で降りすぎています。Betのサイズと相手のここまでの流れを見て、ポットオッズで判断しましょう。",
    祈りコール:
      "根拠のないままCallする癖が出ています。相手の連続したBetは、強い手のサインとして受け取りましょう。",
    警告サイン無視:
      "危険なボードとオーバーベットが重なっても、強い手だからと突っ込む癖が出ています。手札の強さよりボードの危険度を優先しましょう。",
    オールイン思考停止:
      "「オールイン＝絶対に強い」という思い込みで降りる癖が出ています。相手のそれまでの行動と自分の手の強さも必ず確認しましょう。",
    サイズ不一致無視:
      "Betサイズが急に大きく変わったサインを見逃しています。それまでの流れと比べて不自然な大きさは、強い手の警告サインです。",
    オーバーバリュー:
      "ナッツではない強い手で、オールインまで反撃しすぎています。弱い手を降ろし強い手だけに呼ばれる非対称に気をつけましょう。",
  };

  return comments[name] || "同じミス名が出ています。正答率よりも、どの癖が出たかを覚えて次の5問に進みましょう。";
}

function buildNextPractice(topMistakes) {
  if (!topMistakes.length) return "同じ5問をもう一度";

  const [name] = topMistakes[0];
  const practice = {
    K持ち過信: "早いポジションのOpen判断",
    なんとなくコール: "誰も入っていない時のRaise/Fold判断",
    ブラインド守りすぎ: "SBのvs Open判断",
    怖がりフォールド: "BBで守れる手の確認",
    強い手で弱気: "QQ+/AKの3bet入口",
    A持ち過信: "弱いAのOpen/vs Open判断",
    ポジション過信: "BTNで捨てるべき手の確認",
    スーテッド信仰: "弱いスーテッドのFold判断",
    当たったのにチェック: "トップペアのバリューベット練習",
    何もないのに粘る: "外れた時のFold判断",
    ポケット過信: "オーバーカードが出た時のポケットペア判断",
    ドロー過信: "アウツの枚数と値段の確認",
    トップペア離せない: "トップペアで降りる場面の確認",
    何でもベット: "ミドルペアのポットコントロール",
    焦りブラフ: "外れた時にCheckで済ませる練習",
    主導権の使い忘れ: "低いボードでの継続ベット・ブラフ判断",
    スケアカードに屈する: "怖いカードが落ちた時のCall判断",
    ワンペアで反撃: "ワンペアでのポットコントロール",
    薄いバリュー逃し: "リバーの薄いバリューベット練習",
    ブラフキャッチ拒否: "小さいBetへのCall判断",
    祈りコール: "根拠のないCallをやめる練習",
    警告サイン無視: "オーバーベットとスケアボードの判断",
    オールイン思考停止: "浅いスタックのオールインを見極める練習",
    サイズ不一致無視: "Betサイズの急な変化を見抜く練習",
    オーバーバリュー: "ナッツでない強い手のオールイン判断",
  };

  return practice[name] || "今日間違えたミス名の復習";
}

function render() {
  const app = document.querySelector("#app");
  if (!app) return;

  closeTermPopup();

  if (state.screen === "start") {
    app.innerHTML = renderStartScreen();
    return;
  }

  if (state.screen === "summary") {
    app.innerHTML = renderSummaryScreen();
    return;
  }

  app.innerHTML = renderDrillScreen();
}

function startDrill(street = state.drillStreet) {
  state.drillStreet = street;
  state.screen = "drill";
  state.currentIndex = 0;
  state.selectedAction = null;
  state.activeQuestions = pickDrillQuestions(street);
  state.sessionRecords = [];
  render();
}

function selectAnswer(answer) {
  if (state.selectedAction) return;

  const question = getActiveQuestions()[state.currentIndex];
  const isCorrect = question.acceptableActions.includes(answer);
  const record = {
    questionId: question.id,
    selectedAction: answer,
    recommendedAction: question.recommendedAction,
    isCorrect,
    mistakeName: isCorrect ? null : question.mistakeName,
    primaryMistakeTag: isCorrect ? null : question.primaryMistakeTag,
    answeredAt: new Date().toISOString(),
  };

  state.selectedAction = answer;
  state.sessionRecords.push(record);
  saveRecord(record);
  render();
}

function nextQuestion() {
  if (state.currentIndex >= getActiveQuestions().length - 1) {
    state.screen = "summary";
    render();
    return;
  }

  state.currentIndex += 1;
  state.selectedAction = null;
  render();
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action]");
  if (!target) return;

  const action = target.dataset.action;

  if (action === "start-drill") {
    startDrill(target.dataset.street || "preflop");
  }

  if (action === "restart-drill") {
    startDrill();
  }

  if (action === "answer") {
    selectAnswer(target.dataset.answer);
  }

  if (action === "next-question") {
    nextQuestion();
  }

  if (action === "back-start") {
    state.screen = "start";
    state.selectedAction = null;
    render();
  }

  if (action === "clear-records") {
    clearRecords();
  }

  if (action === "show-term") {
    showTermPopup(target.dataset.term);
  }

  if (action === "close-term") {
    closeTermPopup();
  }
});

render();
