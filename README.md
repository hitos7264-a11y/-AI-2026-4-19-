# 中国AI最新動向 2026年4月19日 ― スマホ特化モダンUIサイト

## 📱 プロジェクト概要

**「中国AI最新動向 徹底解説（2026年4月19日時点）」** 本編16章と補遺編14章（合計30章）を、スマホ表示に完全特化したモダンUIで完全再構築した静的Webサイトです。

**最重要方針：**「事実関係の誤りのみ訂正」レポートの内容を**最も信頼できる一次情報として最優先で反映**しています。原文と異なる箇所は、訂正情報が「正」として記述されています。

## ✅ 現在完了している機能

### 1. トップページ（`index.html`）
- ハイクオリティなヒーローセクション（DeepSeekショックから連続砲撃まで一望）
- 4つのキーメトリクス（LMArena米中差2.7%、Qwen累計7億DL、M2.5運用単価$1/h、研究者帰国率73%）
- **訂正方針ハイライトバナー**（目立つ位置に訂正レポートへの導線）
- 本編16章 + 補遺編14章 = **合計30章への完全TOC**
- 横断リファレンス（訂正／プレイヤー／モデル／年表／用語集／ベンチマーク）カード

### 2. 本編16章（`pages/ch01` 〜 `ch16`）
1. DeepSeek（浙江省杭州／V3=2024/12、R1=2025/1 訂正反映）
2. 阿里巴巴 Qwen（30億元クーポン 訂正反映）
3. 月之暗面 Kimi K2.5
4. 智譜 GLM-5
5. 字節跳動 Doubao / Seedance / Seed
6. 百度 ERNIE 5.0（**2026/1/15 正式版／LMArena 1,460点** 訂正反映）
7. MiniMax M2.5 / M2.7
8. 小米 MiMo-V2シリーズ
9. 騰訊 Hunyuan
10. 快手 Kling 3.0
11. Manus（Meta傘下）
12. 具身智能とヒューマノイド
13. 華為Ascend・CloudMatrix（**Ascend 920 = 4 TB/s** 訂正反映）
14. 米中チップ地政学
15. 政策・規制・オープンソース国策
16. 総括

### 3. 補遺編14章（`pages/ch17` 〜 `ch30`）
17. 階躍星辰（StepFun）・百川智能・DeepSeek-OCR
18. ポストSora秩序（Vidu 台頭）
19. 中国AIチップ「二次元戦争」（Cambricon黒字化 他）
20. CloudMatrix 384 工学詳細（電力を武器化）
21. 中国AIクラウド市場（Alibaba 35.8% / Volcano 14.8%）
22. 「AI+エネルギー」国家戦略
23. 車載AIと自動運転（NIO／XPeng／Li Auto）
24. 医療・創薬AI（XtalPi黒字化 他）
25. AI for Science（Pangu / FuXi / FengWu）
26. 著作権・法理の輸出（Li v. Liu判決）
27. 中東三角形（HUMAIN / G42）
28. スタンフォード AI Index 2026
29. AI人材市場の熱狂
30. 補遺の総括

### 4. 横断リファレンスページ
- `pages/corrections.html` — **訂正レポート（全6点）** と出典リンク
- `pages/timeline.html` — 2024.12 → 2026.04 の主要イベント年表
- `pages/models.html` — 基盤モデル・カタログ（タグフィルタ付）
- `pages/players.html` — 主要プレイヤー一覧（AI／チップ／クラウド／ロボット／EV／医療でフィルタ）
- `pages/glossary.html` — **用語集（検索機能付き）** — DSA、MoE、CM384、HLE、MVL、Ultra-Sparse MoE 他
- `pages/benchmarks.html` — ベンチマーク早見表

### 5. モバイル特化UI要素
- ダークテーマ（深い黒基調、中国カラー＝赤×金のアクセント）
- **スティッキー App Bar**（戻る導線 + タイトル + サブタイトル）
- **固定 Bottom Tab Bar**（ホーム／年表／モデル／用語／訂正）
- タッチ最適化された TOC リスト、カード、チップフィルタ
- `env(safe-area-inset-bottom)` で iPhone ノッチ対応
- backdrop-filter による磨りガラスエフェクト
- prev/next の章ナビゲーション（全ページ）
- 訂正箇所を目立たせる専用コールアウト（赤系）

## 🛠️ 技術スタック
- **純静的HTML/CSS/JavaScript**（フレームワーク無し、CDNはGoogle Fontsのみ）
- Noto Sans JP / JetBrains Mono（Google Fonts）
- スマホファースト設計（max-width:720px）
- **進捗バーは導入していません**（要件どおり）
- **画像は使用していません**（要件どおり）

## 🧭 主要機能エントリーURI

| URI | 機能 | パラメータ |
|-----|------|------------|
| `/index.html` | トップページ（30章TOC＋訂正バナー） | なし |
| `/pages/corrections.html` | 訂正レポート全件 | なし |
| `/pages/ch01-deepseek.html` 〜 `/pages/ch16-outlook.html` | 本編16章 | なし |
| `/pages/ch17-stepfun-baichuan.html` 〜 `/pages/ch30-conclusion.html` | 補遺編14章 | なし |
| `/pages/timeline.html` | 年表 | なし |
| `/pages/models.html` | モデル・カタログ（フィルタ動作） | なし |
| `/pages/players.html` | プレイヤー一覧（フィルタ動作） | なし |
| `/pages/glossary.html` | 用語集（検索機能） | なし |
| `/pages/benchmarks.html` | ベンチマーク早見 | なし |

## 📁 ファイル構成

```
/
├── index.html              トップページ（30章TOC）
├── README.md
├── css/
│   └── style.css           全ページ共通スタイル（モバイル特化UI）
├── js/
│   └── main.js             タップ挙動・検索・フィルタ
└── pages/
    ├── corrections.html    訂正レポート
    ├── timeline.html       年表
    ├── models.html         モデルカタログ
    ├── players.html        プレイヤー一覧
    ├── glossary.html       用語集（検索）
    ├── benchmarks.html     ベンチマーク早見
    ├── ch01-deepseek.html  〜  ch16-outlook.html    （本編16章）
    └── ch17-stepfun-baichuan.html 〜 ch30-conclusion.html （補遺14章）
```

## 🎯 適用した訂正事項（6点）

1. **DeepSeek本社**：~~深セン~~ → **浙江省杭州市**
2. **DeepSeek V3 / R1 公開時期**：~~2025年1月に立て続け~~ → **V3=2024年12月26日／R1=2025年1月20日**
3. **ERNIE 5.0 正式版公開日**：~~1月22日~~ → **2026年1月15日**
4. **ERNIE 5.0 LMArena スコア（現行）**：~~1,226点（Preview-1220）~~ → **1,460点（正式版 ERNIE-5.0-0110、中国首位・世界8位）**
5. **Qwen App クーポン金額**：~~3億元~~ → **30億元（≒$4.3億米ドル）**
6. **Huawei Ascend 920 メモリ帯域**：~~4 Tbps~~ → **4 TB/s（約4,000 GB/s、HBM3）**

各章の該当箇所には「訂正」コールアウトで <del>旧</del> → <ins>新</ins> の形で明示しています。

## ⏩ 現時点では未実装／発展余地

- 章本文内検索（現在は用語集のみ検索可能）
- ダーク／ライトテーマ切り替え
- お気に入り章のローカル保存
- オフライン対応（Service Worker）
- 共有／OGP個別画像（画像は使用しない方針）

## 🚀 デプロイ方法

デプロイは **Publish タブ**からワンクリックで実行できます。サイトを公開するには、Publish タブから発行してください。

## 📚 データ・出典

本サイトはローカル・クライアントサイドのみで動作し、外部APIや動的データストアは使用していません。すべてのコンテンツは以下のソースに基づいています：

- `中国AI最新動向 徹底解説（2026年4月19日時点）.txt`（本編）
- `中国AI最新動向 補遺編.txt`（17〜30章）
- `中国AIのレポートの事実関係の誤りのみ訂正.txt`（**最優先**として全訂正を反映）
- `中国AI最新動向 徹底解説（2026年4月19日時点）── 全専門用語.txt`（用語集の補強）

ファクトチェック用の公開出典（訂正レポート由来）は `pages/corrections.html` に全URLを掲載しています。
