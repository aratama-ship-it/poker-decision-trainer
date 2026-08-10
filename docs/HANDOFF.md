# Poker Decision Trainer 引き継ぎ資料

最終更新: 2026-07-10

## このプロジェクトの状態

簡易MVPの実装を開始済み。現在は依存関係なしの静的HTML/CSS/JSで、5問ドリル、回答後フィードバック、localStorage集計まで動く。

2026-07-10時点では、プリフロップ15問に加えてフロップ初級10問も追加済み。開始画面からプリフロップ/フロップを選べる。

実装ファイル:

- `apps/Analyze-app/poker-decision-trainer/index.html`
- `apps/Analyze-app/poker-decision-trainer/styles.css`
- `apps/Analyze-app/poker-decision-trainer/app.js`
- `apps/Analyze-app/poker-decision-trainer/README.md`

ユーザーの意向:

- ポーカー判断練習アプリを作りたい
- まずは初心者向けが重要
- ただし最終的には上級者向けまで拡張したい
- 途中で止める可能性があるので、タスクと引き継ぎ資料を残しておきたい
- 最初の設計対象はプリフロップ専用だったが、現在はフロップ初級問題も追加済み
- 追加方針: 国内初心者がGG Pokerなどでオンライン6-max卓を触り始める場面を強く意識する
- 追加方針: 初心者の判断ミスをかなり明確に指摘する体験にしたい

## 最初に読むファイル

1. `apps/Analyze-app/poker-decision-trainer/PROJECT_NOTES.md`
2. `apps/Analyze-app/poker-decision-trainer/docs/2026-07-09-preflop-mvp-design.md`
3. `apps/Analyze-app/poker-decision-trainer/docs/2026-07-09-mode-design-deep-dive.md`
4. `apps/Analyze-app/poker-decision-trainer/docs/2026-07-09-market-research.md`
5. `apps/Analyze-app/poker-decision-trainer/docs/2026-07-09-product-positioning.md`
6. `apps/Analyze-app/poker-decision-trainer/docs/2026-07-09-interface-design.md`
7. `apps/Analyze-app/poker-decision-trainer/docs/2026-07-09-next-work-plan.md`
8. `obsidian-vault/tasks/タスク一覧.md` の「ポーカー判断練習アプリ」項目

## 決定済み

- MVPはテキサスホールデムの初心者向け判断ドリル
- オンライン6-maxキャッシュゲームから始める
- 初心者向けを最優先する
- プリフロップはFold / Call / Raise、フロップはFold / Call / RaiseまたはCheck / Bet
- 解説は「今回見るべきポイント1つ」に絞る
- 上級者向け拡張を見越して、データ構造には `level`、`street`、`gameType`、`sourceType`、`confidence` を持たせる
- モード設計として、MVPではドリルモードと弱点分析の最小版を優先する
- 競合とはGTO精度や網羅性で正面対決せず、「日本語初心者向け」「誤答理由」「ミスの型」に寄せる
- フィードバックは優しすぎず、`これは参加しすぎです` のように判断ミスを明確に指摘する
- UIはスマホファーストで、今日の5問、問題画面、回答後フィードバック、弱点サマリーの4画面に絞る
- 問題画面のテーブル図では、基本ルールとしてアクション開始位置、Fold済み、Raise/Bet済み、Check済み、あなたの番を表示する

## 未決定

- 本番用の実装技術。現状は静的HTML/CSS/JS。将来的にVite + React + TypeScriptへ移行する余地あり
- アプリ名
- デザイン方向
- 問題データのレビュー基準
- ポーカー戦略の参照元
- 公開方法
- フロップ問題を正式MVPに含めるか、実験モードとして扱うか

## 推奨実装方針

迷ったら以下で始める。

- Vite
- React
- TypeScript
- CSS Modulesまたは普通のCSS
- 問題データは最初 `src/data/questions.ts`
- 進捗保存はlocalStorage

最小構成:

```text
apps/Analyze-app/poker-decision-trainer/
  package.json
  index.html
  src/
    main.tsx
    App.tsx
    data/questions.ts
    types.ts
    components/
      QuestionCard.tsx
      AnswerPanel.tsx
      ProgressSummary.tsx
    styles.css
```

## 現在の実装確認タスク

1. `apps/Analyze-app/poker-decision-trainer` で `python3 -m http.server 5173` を起動する
2. `http://localhost:5173` を開く
3. プリフロップを5問解く
4. フロップを5問解く
5. 回答後フィードバック、詳細解説、結果画面、記録削除が動くか確認する
6. スマホ幅でポジション図とボタンが崩れないか確認する
7. テーブル図で、誰がFold済みか、誰がRaise/Bet済みか、いま誰の番かが分かるか確認する

現在の `Question` データには、概ね以下が入っている。

- `primaryMistakeTag`
- `mistakeName`
- `wrongActionExplanations`
- `sourceRef`
- `reviewStatus`
- `version`
- `toneLevel`

## 初期UIイメージ

1画面完結。

上から:

- タイトル
- 今日の進捗
- 問題カード
- 3つの回答ボタン
- 回答後の解説パネル
- 次へボタン
- 弱点タグの簡易表示

初心者向けなので、初期画面にレンジ表や細かい数値は出さない。

## 重要な設計原則

### 1. 正解表アプリにしない

初心者にとって大事なのは「この手はRaise」と暗記することだけではない。

なぜその判断になるか、何を見ればいいか、どんな間違いをしやすいかを毎問短く出す。

### 2. 専門用語は段階的に出す

初回からGTO、MDF、SPR、レンジ優位などを並べない。

必要なら詳細解説に逃がす。

### 3. 上級者向けの余地をデータに残す

将来は単一正解ではなく、混合戦略や相手タイプ別の分岐が必要になる。

そのため、初期から `acceptableActions`、`sourceType`、`confidence` を持たせる。

### 4. ポーカー助言の精度に注意する

最初の問題は手書きでよいが、断定しすぎない。

表現は「基本」「初心者向けには」「100BB 6-maxキャッシュでは」など条件を明示する。

### 5. 判断ミスをはっきり指摘する

ユーザーの希望として、初心者がやりがちな失敗を徹底的に言ってくる体験に寄せる。

ただし人格ではなく判断を指摘する。

例:

- 良い: `これは参加しすぎです。Kがあるだけで強いと思うのは危険です。`
- 避ける: `そんなプレイでは勝てません。`

## 次回再開時のおすすめプロンプト

現在の実装をチェックする場合:

```text
apps/Analyze-app/poker-decision-trainer の README.md、PROJECT_NOTES.md、docs/HANDOFF.md を読んで、現在の静的HTML/CSS/JS実装をレビューしてください。特にプリフロップ15問・フロップ10問の問題データ、UI表示、localStorage集計、ドキュメントの整合性を確認してください。
```

Claude Codeで再開する場合:

```text
apps/Analyze-app/poker-decision-trainer の PROJECT_NOTES.md と docs/HANDOFF.md と docs/2026-07-09-preflop-mvp-design.md を読んで、プリフロップ専用MVPを Vite + React + TypeScript で実装してください。まずは問題5問、Fold/Call/Raise、回答後解説、localStorageの正答率保存まででお願いします。
```

モード設計も反映する場合:

```text
apps/Analyze-app/poker-decision-trainer の PROJECT_NOTES.md、docs/HANDOFF.md、docs/2026-07-09-preflop-mvp-design.md、docs/2026-07-09-mode-design-deep-dive.md を読んで、プリフロップ専用MVPを実装してください。最初はドリルモードと弱点分析の最小版を優先し、Question型には wrongActionExplanations / sourceType / confidence / reviewStatus を含めてください。
```

競合調査も反映する場合:

```text
apps/Analyze-app/poker-decision-trainer/docs/2026-07-09-market-research.md も読んで、GTO WizardやLucidと正面衝突しないよう、日本語初心者向け・誤答理由・ミスの型分析を中心にMVPを設計してください。
```

プロダクト軸も反映する場合:

```text
apps/Analyze-app/poker-decision-trainer/docs/2026-07-09-product-positioning.md も読んで、国内初心者がオンライン6-max卓を始める場面に寄せてください。フィードバックは優しすぎず、初心者の判断ミスを mistakeName と wrongActionExplanations で明確に指摘する設計にしてください。
```

次の設計作業から始める場合:

```text
apps/Analyze-app/poker-decision-trainer/docs/2026-07-09-next-work-plan.md と docs/2026-07-09-interface-design.md を読んで、実装には入らず、初期20問の問題設計、ミス名・タグ体系、フィードバック文テンプレート、MVP画面設計、データ型最終案を順番に作ってください。
```

より小さく始める場合:

```text
apps/Analyze-app/poker-decision-trainer の設計資料を読んで、まずはプレーンHTML/CSS/JSで動くプロトタイプを作ってください。問題5問、3択、回答後解説だけで大丈夫です。
```

## 注意

このアプリは初心者向けの学習補助。実戦で必ず利益が出る保証をする表現は避ける。
