# Poker Decision Trainer: モード別深掘り設計

作成日: 2026-07-09

## 目的

プリフロップ専用MVPから始めつつ、将来的にフロップ以降、トーナメント、上級者向けまで拡張できるように、各モードの役割と必要なデータを整理する。

この設計で重視する「精度」は2種類ある。

- 戦略精度: その判断がポーカー戦略として大きく外れていないこと
- 学習精度: 初心者が誤解せず、次の判断に使える形で理解できること

MVPでは戦略精度を完璧にしすぎるより、条件を限定して外しにくくする。最初は `100BB / 6-max / cash / rake影響は簡略化 / プリフロップ` に固定する。

## モード一覧

優先順:

1. ドリルモード
2. レッスンモード
3. 復習・弱点分析モード
4. シナリオ練習モード
5. レンジ表モード
6. ハンド履歴レビュー風モード
7. 上級者モード
8. トーナメントモード
9. 問題管理・検証モード

MVPで必要なのは 1 と 3 の最小版。2 は薄く入れてもよい。4以降はデータ設計だけ先に耐えられるようにしておく。

## 1. ドリルモード

### 役割

1問ずつ判断して、すぐに解説を受ける主力モード。

初心者にとっては「考える順番」を身につける場所。上級者にとっては「特定スポットの反復練習」をする場所になる。

### MVP仕様

- プリフロップのみ
- Fold / Call / Raise の3択
- 1問30秒以内
- 回答後に即解説
- `focusTag` は1つだけ
- 出題はランダムではなく、初期はカリキュラム順でもよい

### 表示する情報

初心者向け:

- 自分のハンド
- 自分のポジション
- 前のアクション
- 有効スタック
- 選択肢

詳細表示:

- なぜ他の選択肢が良くないか
- 相手の想定レンジ
- レンジ表での位置
- 例外条件

### 出題ロジック

初期:

- `level = beginner`
- `street = preflop`
- `focusTag` の偏りが出すぎないようにする
- 直近で間違えた `mistakeTags` を少し多めに出す

将来:

- 正答率が高いタグは出題頻度を下げる
- 誤答が多いタグは似た問題を出す
- ただし同じハンド暗記にならないよう、近い構造の別ハンドに置き換える

例:

- `K7o LJ open` を間違えたら、次は `Q8o HJ open` や `A4o LJ open` を出す
- `BTN AJo open` をFoldしたら、`CO ATs open` や `BTN KQo open` を出す

### 精度を上げる設計

- 問題ごとに条件を明記する
- `sourceType` と `confidence` を必須にする
- 断定表現を避け、「この条件では基本」と説明する
- 境界ハンドは初心者MVPでは出しすぎない
- 初期問題は明確に差が出るスポット中心にする

### MVPで避ける問題

- Solverでも混合になりやすいハンド
- レークや相手傾向で大きく変わるスポット
- SB vs BBの細かい頻度
- 4bet以降
- オールイン判断

## 2. レッスンモード

### 役割

ドリルで間違える前に、最低限の概念を短く学ぶモード。

教科書ではなく、ドリルの正答率を上げるための「前提知識カード」として扱う。

### 初期レッスン案

1. ポジションとは何か
2. なぜ参加しすぎると負けやすいのか
3. CallとRaiseの違い
4. キッカーとは何か
5. スーテッドの過信
6. ブラインドで守る/守らない
7. 3betの入口

### 1レッスンの構造

```text
タイトル
一言結論
例
よくある勘違い
このレッスンに対応するドリルへ
```

例:

```text
タイトル: ポジション
一言結論: 後ろで行動できる人ほど有利。
例: Buttonはフロップ以降も最後に行動しやすい。
よくある勘違い: 同じAJoならどの位置でも同じ強さだと思う。
対応ドリル: positionタグの問題
```

### 精度を上げる設計

- レッスンは短く、1テーマ1結論にする
- ドリル問題と `focusTag` で接続する
- レッスン本文に例外を詰め込みすぎない
- 詳細は「もっと詳しく」に分離する

### データ構造案

```ts
type Lesson = {
  id: string;
  title: string;
  level: "beginner" | "novice" | "intermediate" | "advanced";
  relatedTags: SkillTag[];
  oneLineTakeaway: string;
  explanation: string;
  commonMisconception: string;
  exampleQuestionIds: string[];
  nextLessonIds?: string[];
};
```

## 3. 復習・弱点分析モード

### 役割

ユーザーが「自分は何を間違えやすいか」を見るモード。

初心者向けアプリとしては、ここが差別化ポイントになる。単なる正答率ではなく、ミスの型を見せる。

### MVP仕様

- 正答率
- 解いた問題数
- 連続正解数
- ミスタグ別のミス回数
- 直近で間違えた問題への再挑戦

### 弱点タグ

初期タグ:

- `too_loose`: 参加しすぎ
- `too_tight`: 降りすぎ
- `position`: ポジション軽視
- `kicker`: キッカー軽視
- `dominated_hand`: 支配されやすい手を過大評価
- `blind_defense`: ブラインド防衛の判断ミス
- `call_vs_raise`: コールとレイズの区別不足
- `initiative`: 主導権の意識不足

### 表示例

```text
今の弱点: ポジション軽視
傾向: 早いポジションで弱い手をRaiseしすぎています。
次にやると良い練習: LJ/HJのオープン判断 5問
```

### 精度を上げる設計

- 1問に複数 `mistakeTags` を持たせる
- ただしユーザーに見せる主因は `primaryMistakeTag` 1つに絞る
- 正解した問題でも、選択に時間がかかった場合は「迷いタグ」として記録できる
- 同じタグでも、ハンド暗記ではなく構造理解に寄せて復習問題を出す

### データ構造案

```ts
type AnswerRecord = {
  questionId: string;
  selectedAction: PokerAction;
  isCorrect: boolean;
  answeredAt: string;
  elapsedMs: number;
  focusTag: SkillTag;
  mistakeTags: SkillTag[];
};

type WeaknessSummary = {
  tag: SkillTag;
  attempts: number;
  mistakes: number;
  recentMistakes: number;
  confidenceScore: number;
};
```

## 4. シナリオ練習モード

### 役割

テーマを絞って連続練習するモード。

ドリルが総合問題なら、シナリオ練習は「今日はButtonのオープンだけ」「BB防衛だけ」のように絞る。

### 初期シナリオ案

- はじめてのプリフロップ
- 早いポジションで参加しすぎない
- Buttonでチャンスを逃さない
- ブラインドで守りすぎない
- 強い手で主導権を取る
- 相手のRaiseに対して慎重になる

### 将来シナリオ案

- BTN vs BB
- CO open vs BTN 3bet
- SB vs BB
- 3bet pot
- C-bet基礎
- トップペア判断
- ドロー判断

### 精度を上げる設計

- シナリオごとに前提条件を固定する
- 問題の順番を設計する
- 最初は明確な問題、後半に境界問題を入れる
- 境界問題は「厳密な正解」ではなく「判断材料を言えるか」を重視する

### データ構造案

```ts
type Scenario = {
  id: string;
  title: string;
  level: "beginner" | "novice" | "intermediate" | "advanced";
  description: string;
  questionIds: string[];
  targetTags: SkillTag[];
  prerequisites?: string[];
  completionGoal: {
    minQuestions: number;
    minAccuracy: number;
  };
};
```

## 5. レンジ表モード

### 役割

プリフロップの全体像を見るモード。

初心者には最初から全面に出さない。ドリル後の補助として使う。

### 初期仕様

- ポジションを選ぶ
- 13x13ハンドマトリクスを見る
- Raise / Fold / 状況次第 を色分け
- タップすると初心者向け説明を出す

### 注意点

レンジ表は便利だが、初心者は暗記表として見がち。アプリの主役にしすぎると「なぜそうするか」が抜ける。

### 精度を上げる設計

- レンジ表にはバージョンを持たせる
- キャッシュ/トーナメント/スタック深度を混ぜない
- 参照元を明記できるようにする
- 境界ハンドは `mixed` または `situational` にする
- 問題生成はレンジ表から行えるが、解説は手書きで補う

### データ構造案

```ts
type RangeCellAction = "raise" | "call" | "fold" | "mixed" | "situational";

type RangeChart = {
  id: string;
  title: string;
  gameType: "cash" | "tournament";
  tableSize: "6max" | "9max";
  stackDepthBb: number;
  position: string;
  facingAction: string;
  sourceType: "manual" | "chart_based" | "solver_based";
  version: string;
  cells: Record<string, RangeCellAction>;
};
```

## 6. ハンド履歴レビュー風モード

### 役割

実戦に近い流れで判断するモード。

プリフロップ単発ではなく、アクション履歴を読んで「ここで何を考えるか」を練習する。

### MVPでは不要

初心者MVPでは情報量が多すぎる。Phase 3以降でよい。

### 使い方

- 実戦ログ風に状況を表示
- 各ストリートで判断
- 最後に全体レビュー
- 「どこでミスが起きたか」を表示

### 精度を上げる設計

- 1ハンド全体に `learningObjective` を持たせる
- 各ストリートに個別の `decisionPoint` を持たせる
- 結果論で評価しない
- Showdown結果を見せるかどうかは学習目的で制御する

### データ構造案

```ts
type HandReview = {
  id: string;
  title: string;
  level: string;
  gameType: "cash" | "tournament";
  tableSize: "6max" | "9max";
  stackDepthBb: number;
  learningObjective: string;
  decisionPoints: Question[];
  result?: string;
  reviewSummary: string;
};
```

## 7. 上級者モード

### 役割

単一正解ではなく、頻度、EV、相手傾向、レンジ全体で判断するモード。

初心者モードと同じUIでやると混乱するため、明確に分ける。

### 扱う内容

- レンジ vs レンジ
- ブロッカー
- ベットサイズ
- MDF
- SPR
- EV
- 混合戦略
- GTOとエクスプロイトの比較
- 相手タイプ別調整

### 回答形式

初級:

- Fold / Call / Raise

上級:

- アクション + サイズ
- 頻度選択
- 複数正解
- 「GTO寄りなら」「相手が降りすぎなら」の分岐

### 精度を上げる設計

- Solver由来の問題は `sourceType = solver_based`
- Solver設定を記録する
- レーク、スタック、サイズ候補、レンジ前提を明記する
- EV差が小さい問題は「ほぼ同等」と表示する
- 初心者向け問題と混ぜない

### データ構造追加案

```ts
type AdvancedEvaluation = {
  action: PokerAction;
  sizeBb?: number;
  frequency?: number;
  evBb?: number;
  note?: string;
};

type SolverMetadata = {
  solverName?: string;
  sourceFile?: string;
  rakeModel?: string;
  rangesVersion?: string;
  betSizes?: string[];
};
```

## 8. トーナメントモード

### 役割

キャッシュゲームとは別の判断体系を扱う。

初心者には混ぜない。別モードとして明示する。

### 扱う内容

- スタック深度
- Push/Fold
- Ante
- バブル
- ICM
- ファイナルテーブル
- ショートスタック

### 精度を上げる設計

- キャッシュの問題と完全に分ける
- `anteBb`、`playersLeft`、`payouts`、`averageStackBb` を持てるようにする
- ICM問題ではチップEVと賞金EVを混同しない
- 初心者向けにはまずPush/Foldのみ

### データ構造追加案

```ts
type TournamentContext = {
  anteBb?: number;
  playersLeft?: number;
  paidPlaces?: number;
  averageStackBb?: number;
  payouts?: number[];
  heroStackBb: number;
  tableStacksBb?: number[];
};
```

## 9. 問題管理・検証モード

### 役割

ユーザー向けではなく、問題の品質を上げるための管理モード。

このアプリは問題データの質が価値の中心になるため、後々かなり重要。

### 必要な機能

- 問題一覧
- タグ別フィルタ
- `confidence = low` の問題抽出
- 境界問題の抽出
- 解説が長すぎる問題の抽出
- 出題回数、誤答率の確認
- ユーザーがよく間違えるが解説が弱い問題の発見

### 精度を上げる設計

- 問題ごとにレビュー状態を持たせる
- 変更履歴を残す
- 戦略レビューと文章レビューを分ける
- 初心者に誤解されやすい説明を実測で直す

### データ構造追加案

```ts
type QuestionReviewStatus =
  | "draft"
  | "needs_strategy_review"
  | "needs_copy_review"
  | "approved"
  | "deprecated";

type QuestionQuality = {
  reviewStatus: QuestionReviewStatus;
  reviewedBy?: string;
  reviewedAt?: string;
  strategyNotes?: string;
  copyNotes?: string;
  observedErrorRate?: number;
  observedConfusionTags?: string[];
};
```

## 共通データ設計の改善案

既存の `Question` に将来追加したい項目。

```ts
type Question = {
  id: string;
  level: "beginner" | "novice" | "intermediate" | "advanced";
  gameType: "cash" | "tournament";
  tableSize: "heads_up" | "6max" | "9max";
  street: "preflop" | "flop" | "turn" | "river";
  stackDepthBb: number;
  heroPosition: string;
  heroHand: string;
  actionHistory: string[];
  potBb?: number;
  board?: string[];
  options: PokerAction[];
  recommendedAction: PokerAction;
  acceptableActions?: PokerAction[];
  focusTag: SkillTag;
  primaryMistakeTag?: SkillTag;
  mistakeTags: SkillTag[];
  explanationSimple: string;
  explanationDetailed?: string;
  beginnerTakeaway: string;
  wrongActionExplanations?: Partial<Record<PokerAction, string>>;
  sourceType: "manual" | "chart_based" | "solver_based";
  sourceRef?: string;
  confidence: "low" | "medium" | "high";
  reviewStatus?: QuestionReviewStatus;
  version?: string;
};
```

重要なのは `wrongActionExplanations`。初心者向けでは「なぜ正解か」より「なぜ自分の選択が危ないか」の方が学習効果が高い。

## 初期MVPへの落とし込み

最初に実装する範囲:

- ドリルモード
- 弱点分析モードの最小版
- レッスンモードはテキストカード数枚だけ

最初に作る問題:

- 20問ではなく5問からでよい
- 5問すべて明確なスポットにする
- 各問題に `wrongActionExplanations` を持たせる
- 各問題の `confidence` は `medium` にして、後でレビュー対象にする

最初に実装しないもの:

- レンジ表
- Solver連携
- トーナメント
- ハンド履歴レビュー
- 上級者モード
- 問題管理UI

ただしデータ構造だけは、後から壊さずに足せる形にする。

## 精度を高めるための運用

### Phase 1

手書き問題でUIと学習体験を確認する。

基準:

- 初心者が30秒以内に回答できる
- 解説を読んで、次に見るべきポイントが1つ分かる
- 正誤判定が条件限定で大きく外れていない

### Phase 2

レンジ表ベースにする。

基準:

- ポジション別オープンレンジ
- vs Openの対応
- 3betの基本レンジ
- 問題とレンジ表の整合性

### Phase 3

レビュー可能な問題管理にする。

基準:

- 低信頼問題を一覧できる
- ユーザー誤答率が高い問題を直せる
- 解説の品質を改善できる

### Phase 4

Solverまたは外部チャート由来の高精度データを取り込む。

基準:

- 設定条件を保存する
- EV差が小さい問題を単一正解にしない
- 初心者向け説明へ翻訳する

## 結論

最初に作るべき画面は少なくてよい。

ただし、データには最初から以下を入れる。

- `focusTag`
- `primaryMistakeTag`
- `mistakeTags`
- `wrongActionExplanations`
- `sourceType`
- `sourceRef`
- `confidence`
- `reviewStatus`
- `version`

これにより、初心者向けMVPとして軽く作りながら、将来的に上級者向けや高精度な問題管理へ進められる。

