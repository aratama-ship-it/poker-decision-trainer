# Poker Decision Trainer: プリフロップMVP設計

作成日: 2026-07-09

## 目的

ポーカー初心者が、オンライン6-max卓で頻出するプリフロップ判断の基礎を練習するWebアプリを作る。

狙いは、初心者にありがちな以下の問題を減らすこと。

- 参加しすぎる
- ポジションを軽視する
- AやKがあるだけで強いと思う
- コールとレイズの意味を区別できない
- 相手の強いアクションに対して楽観的に払いすぎる
- 「なんとなく怖い」で強い手まで降りる

## MVPのスコープ

### 対象ゲーム

- テキサスホールデム
- 6-max
- キャッシュゲーム
- 有効スタック100BBを基本
- プリフロップのみ
- GG Pokerなどのオンライン環境で遊び始める国内初心者を主な利用イメージにする

### 対象ユーザー

- 役の強さは知っている
- オンラインの6人卓で、Fold / Call / Raiseをその場で選ぶ経験はある
- ただしポジション、レンジ、オープン、3betなどは曖昧
- GTOやSolverの細かい話はまだ早い
- まずは「降りるべき手で参加しない」「入るべき手で入る」を身につけたい

### 問題形式

1問ずつ状況を表示し、ユーザーが行動を選ぶ。

基本の選択肢:

- Fold
- Call
- Raise

将来の拡張で追加:

- Check
- Bet
- 3bet
- 4bet
- All-in
- Mixed

## 画面構成

### 問題画面

表示する情報:

- ハンド: `AJo` など
- 自分のポジション: BTN / CO / HJ / LJ / SB / BB
- 前のアクション: 全員フォールド、UTG Raise、CO Raise など
- 有効スタック: 100BB
- ブラインド: 1BB/0.5BB
- 難易度: 初心者 / 初級者

初心者向けに、画面では情報を出しすぎない。最初は「何を見る問題か」が分かるようにする。

例:

```text
あなた: AJo
ポジション: Button
前のアクション: 全員フォールド
有効スタック: 100BB

どうする？
[Fold] [Call] [Raise]
```

### 回答後画面

表示する情報:

- 正解/不正解
- ミス名
- 結論
- シンプル解説
- 覚えるポイント
- よくあるミス
- ミスタグ

例:

```text
不正解: Call

ミス: コール逃げ

結論:
この手はRaiseが基本です。Callで様子見する場面ではありません。

理由:
ButtonのAJoは、全員フォールドで回ってきたなら十分に主導権を取れる手です。
Callにするとブラインドに安く参加され、せっかくのポジションとハンドの強さを活かしにくくなります。

覚えるポイント:
誰も参加していない時は、参加するなら基本はRaiseです。
```

別例:

```text
不正解: Raise

ミス: K持ち過信

結論:
これは参加しすぎです。

理由:
Kがあるので強そうに見えますが、K7oはキッカーが弱く、早いポジションでは後ろに強い手が残っています。
こういう手で入る癖があると、フロップ後に弱いトップペアで苦しくなりがちです。

覚えるポイント:
早いポジションでは、Kがあるだけで参加しない。
```

## 学習設計

### 初心者に最初に教える順番

1. ポジション
2. 参加しすぎない
3. 強いハンドで主導権を取る
4. キッカー
5. 相手のレイズに対する慎重さ
6. ブラインドでの守りすぎを避ける
7. コールよりレイズがよい場面
8. 3betの入口

### フィードバック方針

初心者の判断ミスは、かなり明確に指摘する。

ただし人格を否定するのではなく、判断と癖を指摘する。

例:

- 「これは参加しすぎです」
- 「Aがあるだけで強いと思うのは危険です」
- 「そのCallは様子見ではなく、損な癖になりやすいです」
- 「ブラインドを払っているから守る、は理由として弱いです」

MVPでは `firm` な口調を基本にする。将来的には、優しめ/通常/鬼コーチのように口調を選べる余地を残す。

### 各問題の主題は1つに絞る

悪い例:

> この手はレンジ下限で、ポジション、相手レンジ、レーク、SPR、エクイティ実現率を考えると...

良い例:

> 今回のポイントはポジションです。早い位置では、後ろに強い手を持った相手が残っているので、微妙な手で参加しすぎないことが大事です。

## 問題データ構造案

```ts
type PokerAction =
  | "fold"
  | "call"
  | "raise"
  | "check"
  | "bet"
  | "three_bet"
  | "four_bet"
  | "all_in"
  | "mixed";

type SkillTag =
  | "position"
  | "starting_hand"
  | "open_range"
  | "call_vs_raise"
  | "three_bet"
  | "blind_defense"
  | "kicker"
  | "too_loose"
  | "too_tight"
  | "dominated_hand"
  | "initiative";

type FeedbackTone = "neutral" | "firm" | "strict";

type Question = {
  id: string;
  level: "beginner" | "novice" | "intermediate" | "advanced";
  gameType: "cash" | "tournament";
  tableSize: "heads_up" | "6max" | "9max";
  street: "preflop" | "flop" | "turn" | "river";
  stackDepthBb: number;
  heroPosition: "LJ" | "HJ" | "CO" | "BTN" | "SB" | "BB";
  heroHand: string;
  actionHistory: string[];
  potBb?: number;
  board?: string[];
  options: PokerAction[];
  recommendedAction: PokerAction;
  acceptableActions?: PokerAction[];
  focusTag: SkillTag;
  mistakeName?: string;
  primaryMistakeTag?: SkillTag;
  mistakeTags: SkillTag[];
  wrongActionExplanations?: Partial<Record<PokerAction, string>>;
  explanationSimple: string;
  explanationDetailed?: string;
  beginnerTakeaway: string;
  toneLevel?: FeedbackTone;
  sourceType: "manual" | "chart_based" | "solver_based";
  confidence: "low" | "medium" | "high";
};
```

### データ設計上の注意

- `recommendedAction` は初心者向けの基本方針として扱う
- 上級者向けには `acceptableActions` や `mixed` を使って単一正解ではない問題を扱う
- `sourceType` を持たせ、手書き問題、レンジ表ベース、Solverベースを区別できるようにする
- `confidence` を持たせ、精度に自信がない問題を後で見直せるようにする
- `focusTag` は1問1つだけにして、学習ポイントをぼかさない
- `wrongActionExplanations` で、誤答ごとに違う指摘を出せるようにする
- `mistakeName` で「なんとなくコール」「A持ち過信」など、初心者が覚えやすいミス名を出す

## サンプル問題

```json
{
  "id": "pf-beginner-001",
  "level": "beginner",
  "gameType": "cash",
  "tableSize": "6max",
  "street": "preflop",
  "stackDepthBb": 100,
  "heroPosition": "LJ",
  "heroHand": "K7o",
  "actionHistory": ["folded_to_hero"],
  "options": ["fold", "call", "raise"],
  "recommendedAction": "fold",
  "acceptableActions": ["fold"],
  "focusTag": "position",
  "mistakeName": "K持ち過信",
  "primaryMistakeTag": "too_loose",
  "mistakeTags": ["too_loose", "position", "dominated_hand"],
  "wrongActionExplanations": {
    "call": "Callで安く見たい気持ちは分かりますが、早いポジションのK7oはフロップ後に苦しい形になりやすいです。",
    "raise": "これは参加しすぎです。Kがあるだけで強いと思うのは初心者がよくやるミスです。"
  },
  "explanationSimple": "Kがあるので強そうに見えますが、キッカーが弱く、早いポジションでは後ろに強い手が残っています。初心者はこういう手で参加しすぎると長期的に損しやすいです。",
  "beginnerTakeaway": "早いポジションでは、見た目よりかなり強い手だけで参加する。",
  "toneLevel": "firm",
  "sourceType": "manual",
  "confidence": "medium"
}
```

## 初期問題セット案

最初は20問でよい。網羅よりも、操作感と説明の分かりやすさを確認する。

作るべき問題カテゴリ:

- 早いポジションで弱いオフスートKをFold
- Buttonでそこそこ強いAをRaise
- Small Blindで微妙な手をCallしすぎない
- Big Blindで安く守れる場面
- 強いペアはRaise
- 弱いAはキッカーに注意
- 相手の早いポジションRaiseに対して広くCallしない
- ButtonのStealに対してBBで守る/降りる
- 初心者が好きなスーテッドハンドの扱い
- 3betの入口としてQQ+/AK

初期問題では、特にオンライン6-max初心者がやりがちな以下のミスを優先する。

- なんとなくコール
- A持ち過信
- K持ち過信
- スーテッド信仰
- ポジション無視
- キッカー軽視
- ブラインド守りすぎ
- 強い手で弱気
- レイズへの楽観コール

## UI/UX方針

- スマホで片手操作できる
- 1問30秒以内
- 数字や専門用語は「詳細を見る」に逃がす
- 初期表示はカード、ポジション、前のアクションだけ
- 回答後に「覚えるポイント」を太く見せる
- 正誤よりもミス傾向の蓄積を重視する

## 成績・弱点分析

最低限:

- 総問題数
- 正答数
- 正答率
- 連続正解数
- ミスタグ別のミス回数

ミスタグ例:

- `too_loose`: 参加しすぎ
- `too_tight`: 降りすぎ
- `position`: ポジション軽視
- `kicker`: キッカー軽視
- `dominated_hand`: 支配されやすい手を過大評価
- `blind_defense`: ブラインド防衛の判断ミス
- `call_vs_raise`: コールとレイズの区別不足

## 将来拡張

### Phase 1: プリフロップ初心者MVP

- 20から50問
- 3択
- 即時解説
- ミスタグ集計
- localStorageで進捗保存

### Phase 2: プリフロップ初級者

- 3bet / 4betの入口
- 相手ポジション別の対応
- スタック深度違い
- 9max対応

### Phase 3: フロップ以降

- トップペア
- キッカー
- ドロー
- C-bet
- ボードテクスチャ
- バリューベット
- ブラフ

### Phase 4: 中級者

- レンジ vs レンジ
- ベットサイズ
- 相手タイプ別のエクスプロイト
- ハンド履歴風の連続問題

### Phase 5: 上級者

- GTO/エクスプロイト比較
- Solver結果の手動登録またはインポート
- EV表示
- 混合戦略
- 頻度付き回答

### Phase 6: トーナメント

- Push/Fold
- ICM
- バブル
- ファイナルテーブル
- ショートスタック

## 実装候補

### 最小で始める場合

- HTML/CSS/JavaScript
- JSON問題データ
- localStorage

利点: すぐ作れる。途中で止めてもファイルを開けば動く。

### 少し育てる前提の場合

- Vite + React + TypeScript
- JSONまたはTS配列で問題管理
- localStorage

利点: データ構造とUIを分けやすい。将来の画面追加に強い。

### 本格化する場合

- Next.js + TypeScript
- Supabase
- ユーザーごとの進捗
- 問題管理画面

利点: 公開・ログイン・分析まで進められる。ただしMVPでは重い。

## 推奨

最初は **Vite + React + TypeScript** がよい。

理由:

- 問題データの型を守れる
- UIを部品化しやすい
- 後からNext.jsへ移行しやすい
- 静的ホスティングでも動く
- 学習アプリとして成長させやすい

ただし、1日で触れる試作品が必要ならプレーンHTMLでもよい。
