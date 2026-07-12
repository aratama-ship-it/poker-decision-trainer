# Poker Decision Trainer: 既存サービス調査

作成日: 2026-07-09

## 調査目的

ポーカー判断練習アプリを作る前提で、既存のWebサービス、スマホアプリ、デスクトップツールを整理し、独自性を出せる余地を見つける。

今回の調査対象は主に以下。

- GTO/solver系トレーナー
- プリフロップ/ポストフロップのドリル系
- トーナメント/ICM/Push-Fold系
- 初心者向け学習・クイズ系
- 近接領域の分析ツール

## 市場の大きな分類

### 1. Solver/GTO統合プラットフォーム

高精度な解と大量のスポットを持つ。中級者以上には強いが、初心者には情報量が多い。

代表:

- GTO Wizard
- Lucid Poker
- DTO Poker
- Run It Once Vision

### 2. 実戦シミュレーション型

実際にプレイしながら練習する。初心者にとっては楽しいが、1つずつ概念を学ぶ設計とは限らない。

代表:

- Advanced Poker Training

### 3. ショートスタック/トーナメント特化

Push/Fold、ICM、reshoveなどに強い。トーナメント中級者以上に価値がある。

代表:

- SnapShove
- ICMIZER
- HoldemResources Calculator

### 4. クイズ/コース/動画学習系

コーチングや動画、クイズ、チャートを中心に学ぶ。体系化されているが、アプリとして日々反復する体験はサービスごとに差が大きい。

代表:

- PokerCoaching.com
- Run It Once
- Pairrd

### 5. レンジ・エクイティ分析ツール

判断練習というより、勉強用の計算・分析ツール。初心者の導入にはやや重い。

代表:

- Flopzilla
- PioSOLVER
- PokerStove

## 主要サービス別メモ

## GTO Wizard

URL: https://gtowizard.com/

### 概要

現代ポーカー学習ツールの代表格。Study、Practice、Analyzeを統合しており、プリフロップからリバーまでのスポット学習、カスタムドリル、GTO/EVフィードバック、ハンド履歴分析を提供している。

公式ページでは、GTO Wizard AI、巨大な解ライブラリ、Aggregated Reports、Advanced Trainer、Custom Drills、GTO Reportsなどを打ち出している。

### 強み

- 解の網羅性が高い
- solver-backedで精度訴求が強い
- preflopからriverまで扱う
- custom drillsで弱点補強ができる
- hand history分析まである

### 弱み/空白

- 初心者には情報量が多い
- なぜ初心者が間違えるかの説明より、最適解とEV中心になりやすい
- 日本語初心者向けの導線は弱い
- 「まず何から見ればいいか」を絞る設計ではない

### 参考にしたい点

- Practice / Study / Analyzeの分離
- カスタムドリル
- 弱点分析
- EV差が小さい判断を扱う仕組み

## Lucid Poker

URL: https://lucidpoker.com/

### 概要

GTOトレーニングとsolverを、比較的ゲーム感のある形に寄せているサービス。Web、Windows、Mac、Linux、iOS、Androidに対応している。Daily Cardleという毎日5問程度のクイズ型コンテンツが特徴。

公式ページでは、interactive drills、instant feedback、daily Cardle、pro-picked spots、custom drills、100M+ solved hands、preflop ranges、postflop solves、leaderboard drillsなどを訴求している。

### 強み

- デイリークイズの体験が分かりやすい
- 「Wordle for Poker Players」という習慣化しやすい見せ方
- Web/スマホ/デスクトップ対応
- 無料プランでpreflop rangesやDaily Cardleに触れる
- solver出力をドリル化する方向性が強い

### 弱み/空白

- それでもGTO前提の色が強い
- 初心者の誤答パターンをやさしく分類する設計は前面に出ていない
- 日本語初心者向けではない
- 毎日クイズはあるが、完全初心者のための段階的カリキュラムとは別

### 参考にしたい点

- 1日5問
- デイリーチャレンジ
- leaderboard
- 「複雑なsolver出力をシンプルな反復練習にする」発想

## DTO Poker

URL: https://www.dtopoker.com/

### 概要

GTO戦略を簡略化して学ぶトレーナー。CashとTournamentが分かれている。公式ページでは「GTO Strategies. Simplified.」を打ち出し、トッププレイヤーの知見で作った解、EVを保ちながら学習しやすい戦略、Tournament向けのExplorerなどを訴求している。

### 強み

- GTOを「実行しやすく簡略化」する思想がある
- Cash / Tournamentが分かれている
- トレーナーとしての用途が明確
- 上級者が実戦に落とし込みやすい

### 弱み/空白

- 初心者の最初の一歩というより、GTO学習者向け
- 説明文は英語
- 「ポーカーを始めたばかりの人が、なぜK7oを捨てるのか」まで噛み砕く領域は弱そう

### 参考にしたい点

- Cash / Tournamentを最初から分ける
- 解の複雑さを落として実行しやすくする

## Advanced Poker Training

URL: https://www.pokertraining.com/

### 概要

AI相手に実際にプレイしながら練習するWebサービス。公式ページでは、500 hands per hour、AI coaching、targeted training、GTO-style analysis without complexity、reports、weekly training plans、モバイル/タブレットブラウザ対応などを訴求している。

### 強み

- 実戦形式で楽しい
- 初心者から対応すると明記
- AI相手に大量のハンドをこなせる
- レポートや週間トレーニング計画がある
- 「動画を見るだけではなくプレイして学ぶ」体験

### 弱み/空白

- プレイ量が多い分、初心者が1つの判断材料を整理しにくい可能性
- プリフロップの1問1テーマ学習とは異なる
- 日本語向けではない
- 具体的な初心者誤答への短い解説に特化してはいない

### 参考にしたい点

- 実戦感
- 週間トレーニング計画
- AI相手の練習
- レポートで弱点を見せる

## SnapShove

URL: https://www.snapshove.com/

### 概要

ショートスタックのオールイン判断に特化した計算・トレーニングツール。公式ページではShove/Fold、Call、Reshove、Training Mode、ICM Calculatorを訴求している。レンジはChipEV Nash Equilibriumに基づき、大量のシミュレーションから作成されていると説明されている。

### 強み

- 用途が非常に明確
- スマホ向き
- トーナメント終盤の重要判断に刺さる
- Training Modeがある
- 価格も比較的軽い

### 弱み/空白

- Push/Fold特化なので、通常の100BBキャッシュ初心者には範囲が狭い
- 初心者が最初に学ぶ「参加しすぎない」「ポジション」より後の段階
- 説明はショートスタック前提

### 参考にしたい点

- 狭い領域に絞る強さ
- スマホで即判断できるUI
- トレーニングシミュレーション

## PokerCoaching.com

URL: https://pokercoaching.com/

### 概要

Jonathan Little系の学習サイト。コース、クイズ、GTO charts、Push/Fold charts、cheat sheets、decision making flowchartsなどを提供している。

### 強み

- コースとクイズの両方がある
- キャッシュ/MTT/ショートスタックなどカテゴリが広い
- 教材として体系的
- 初心者向けコースもある

### 弱み/空白

- アプリとして毎日軽く反復する体験より、教材サイト寄り
- 日本語初心者向けではない
- ユーザーの誤答タイプに合わせたマイクロドリルは主役ではない

### 参考にしたい点

- Decision Making Flowcharts
- クイズのカテゴリ分け
- コースからクイズへ接続する導線

## Run It Once / Vision

URL: https://www.runitonce.com/

### 概要

Phil Galfond系の大型トレーニングコミュニティ。動画、コース、フォーラムに加え、VisionというGTO Trainerがある。公式ページでは、Visionは追加solver不要、mobile ready、レンジ内の各ハンドで何をするかを視覚的に学べると説明されている。

### 強み

- 有名プロ・強いブランド
- 動画、コミュニティ、GTO Trainerの組み合わせ
- 学習パスやコースが豊富
- mobile ready

### 弱み/空白

- 初心者向けの単独アプリというより、トレーニング会員サイト
- 英語・上級者寄り
- 「今日5問だけ」「なぜ自分が間違えたか」に絞った体験ではない

### 参考にしたい点

- Learning Paths
- コミュニティ要素
- GTO Trainerを教材サイトに統合する構造

## HoldemResources Calculator

URL: https://www.holdemresources.net/

### 概要

HRCはトーナメント/キャッシュゲームのpreflop/postflop分析に使われる本格的なsolver系ツール。公式ページでは、プロが頼るツール、preflop/postflop analysis、Free ToolsとしてHU Push/Fold Tables、Nash Calculator、ICM Equity Calculator、Large Field ICMなどを提供している。

### 強み

- ICM、Nash、Push/Foldなどに強い
- 本格的な計算ツール
- トーナメント上級者には価値が高い

### 弱み/空白

- 初心者には難しい
- ドリル体験より分析ツール
- スマホの隙間時間学習とは方向が違う

### 参考にしたい点

- 無料ツールで入口を作る
- トーナメント拡張時の設計参考

## PioSOLVER

URL: https://piosolver.com/

### 概要

Holdem向けの高速GTO solver。学習アプリというより、精度の高い解析基盤。

### 強み

- solverとしての信頼性
- 上級者・プロ向け
- Flop Aggregation Reportsなど分析機能

### 弱み/空白

- 初心者向けではない
- 自分で前提設定・解析・解釈が必要
- スマホドリルアプリとは別カテゴリ

### 参考にしたい点

- 将来の精度担保
- solver由来データのメタ情報設計

## Flopzilla

URL: https://www.flopzilla.com/

### 概要

レンジがボードにどう当たるかを分析するHold'em calculator。レンジ、エクイティ、コンボ、フロップタイプ、バンチング効果などを扱う。

### 強み

- レンジとボードの関係を視覚化できる
- 計算が速い
- 中級者がレンジ思考を学ぶのに有用
- GTO+との連携がある

### 弱み/空白

- 初心者には概念が重い
- ドリルではなく分析ツール
- 「次に何を押せばいいか」までは教えない

### 参考にしたい点

- 将来のフロップ以降で「なぜこのボードは有利か」を見せる視覚化

## ICMIZER

URL: https://www.icmizer.com/

### 概要

ICM、Push/Fold、PostflopizerなどのGTO戦略ソフト。ページ取得では詳細がほぼ取れなかったため、今回は名称とカテゴリ把握に留める。

### 想定される位置づけ

- トーナメント/ICM専門ツール
- 初心者MVPの直接競合ではない
- 将来のトーナメントモード設計時に再調査が必要

## Pairrd

URL: https://pairrd.com/

### 概要

ページ取得ではJavaScript必須で詳細が取れなかった。タイトル上は「Free Quizzes Daily」で、日次クイズ系のポーカー学習サービスと見られる。

### 想定される位置づけ

- Daily quiz系
- LucidのCardleに近い可能性
- 競合として再調査対象

## 競合から見える空白

## 1. 完全初心者向けの「判断理由」特化

多くの既存サービスは、GTO、EV、レンジ、solver精度を強く打ち出している。初心者には価値が高い一方で、最初の理解には重い。

独自性:

- 1問1テーマ
- 「なぜ正解か」より「なぜその間違いをしがちか」
- Kがあるから強そう、スーテッドだから参加したい、Aがあるから降りたくない、という初心者の心理に沿う

## 2. 日本語・国内初心者向け

主要サービスはほぼ英語。日本語で、用語を段階的に出す初心者向けアプリは余地がある。

独自性:

- 日本語の自然な解説
- 英語ポーカー用語と日本語説明の橋渡し
- ライブポーカー/アミューズメントポーカー初心者にも使いやすい表現

## 3. 「正答率」ではなく「ミスの型」を育てる

既存のGTO系は正解/EV/頻度に寄りやすい。初心者には「自分は参加しすぎ」「ポジション軽視」「キッカー過信」が見える方が学習しやすい。

独自性:

- 弱点タグ診断
- 今日のミス傾向
- 次にやるべき5問
- 誤答理由別の復習

## 4. Daily 5問 + 超短い解説

LucidのCardleはかなり近いが、上級者・GTO寄り。初心者専用の「今日5問だけ」はまだ空白がある。

独自性:

- 1日5問
- 1問30秒
- 回答後の解説は3行
- 詳細は隠す
- 継続しやすさを重視

## 5. 段階的にsolver情報を開示する

初心者には「基本はRaise」、中級者には「レンジ上はRaise」、上級者には「頻度とEV」を見せる。

独自性:

- Beginner view
- Detail view
- GTO view
- 同じ問題をレベル別に解説

## 6. プレイ前後の「準備・復習」アプリ

多くの高機能ツールは机で勉強する感覚が強い。スマホでライブポーカー前に5分だけ確認する使い方は余地がある。

独自性:

- 今日のウォームアップ
- プレイ後の反省タグ入力
- 次回までの宿題5問
- ライブポーカー初心者向けの心理的ハードルを下げる

## 7. 厳密性を保ちながら断定しすぎない設計

初心者向けで怖いのは、雑な戦略を断定すること。ここは競合との差別化というより信頼設計。

独自性:

- 問題ごとに前提条件を表示
- sourceType / confidence / reviewStatusを持つ
- 境界問題は「基本」「相手次第」「混合」を明示
- 「このアプリは実戦利益を保証しない」と明記

## 推奨ポジショニング

### 一言

日本語初心者向けの、ポーカー判断ドリルアプリ。

### 競合とずらす

GTO WizardやLucidと正面から戦わない。

それらは「正確な解を大量に持つサービス」。こちらは「初心者が最初に間違える理由を直すサービス」にする。

### 初期キャッチコピー案

- ポーカーの「なんとなくコール」を減らす
- 1日5問で、降りる・入る・上げるの判断を覚える
- GTOの前に、まずはミスの型を知る
- 初心者のためのプリフロップ判断ドリル

## MVPに反映するべきこと

1. 最初はプリフロップ100BB 6-max cashに固定
2. 問題は明確なスポットだけにする
3. `wrongActionExplanations` を必須にする
4. `primaryMistakeTag` を必須にする
5. 1日5問モードを最初から意識する
6. 解説は3段階にする
   - 一言
   - 初心者向け
   - 詳細
7. レンジ表は主役にしない
8. 将来のGTO精度担保用に `sourceType`、`sourceRef`、`confidence`、`reviewStatus` を持つ

## 次に追加調査するなら

- App Store / Google Play上の個別アプリレビュー
- Preflop+ / Postflop+ などスマホ専用アプリの現状
- Pairrdの中身
- 日本語圏のポーカー学習アプリ/LINE bot/Discord教材
- 国内アミューズメントポーカー初心者の悩み

## 参考ソース

- GTO Wizard: https://gtowizard.com/
- Lucid Poker: https://lucidpoker.com/
- DTO Poker: https://www.dtopoker.com/
- Advanced Poker Training: https://www.pokertraining.com/
- SnapShove: https://www.snapshove.com/
- PokerCoaching.com: https://pokercoaching.com/
- Run It Once: https://www.runitonce.com/
- HoldemResources Calculator: https://www.holdemresources.net/
- PioSOLVER: https://piosolver.com/
- Flopzilla: https://www.flopzilla.com/
- ICMIZER: https://www.icmizer.com/
- Pairrd: https://pairrd.com/

