# Notion Widgets

Notionのページに `/embed` で貼って使える、シンプルなウィジェット集です。GitHub Pagesで公開しています。

## タイル（tiles）

ベントー時計のタイルを1枚ずつ使えるウィジェット。Notionの列に並べて自由に配置できます。タイルは縦横比を保ったまま、埋め込み枠に収まる最大の大きさで表示されます（標準の比率：時計 2.4:1、今年の進み 1.2:1、ほかは 1:1）。

| タイル | URL | 専用オプション |
|---|---|---|
| デジタル時計 | `https://jun-say.github.io/notion-widgets/tiles/time/` | `?sec=off` |
| 日付 | `https://jun-say.github.io/notion-widgets/tiles/date/` | — |
| アナログ時計 | `https://jun-say.github.io/notion-widgets/tiles/analog/` | `?hands=orange` `?label=HOME` |
| 日の出・日の入り | `https://jun-say.github.io/notion-widgets/tiles/sun/` | `?city=osaka` |
| 今年の進み | `https://jun-say.github.io/notion-widgets/tiles/year/` | — |
| 天気 | `https://jun-say.github.io/notion-widgets/tiles/weather/` | `?city=osaka` `?unit=f` `?lat=&lon=&name=` |
| カウントダウン | `https://jun-say.github.io/notion-widgets/tiles/countdown/` | `?date=2026-12-25&title=クリスマス` |
| ポモドーロ | `https://jun-say.github.io/notion-widgets/tiles/pomodoro/` | `?work=25&break=5` `?sound=off` |

全タイル共通：`?ratio=`（縦横比。例 `2:1`・`1.5`、枠いっぱいは `fill`）、`?min=` / `?max=`（タイルの高さの最小・最大をpxで）、`?align=left|center|right`、`?font=rounded`（M PLUS Rounded 1c Black）、`?color=`（orange / blue / red / yellow / green / gray / white / black / navy、または#なしの16進数）、`?frame=on`、`?theme=light|dark`

## ベントー時計（bento）

デジタル・アナログ時計、日付、日の出／日の入り、今年の進みをタイルで並べたウィジェット。

埋め込み用URL：`https://jun-say.github.io/notion-widgets/bento/`（オプション：`?sec=off` `?city=osaka` `?theme=dark`）

## 時計（clock）

日本時間の時刻・日付・曜日と、今年の進み具合を表示します。フォントは M PLUS 1。

埋め込み用URL：`https://jun-say.github.io/notion-widgets/clock/`

| オプション | 値 | 例 |
|---|---|---|
| theme | auto（標準）／ light ／ dark | `?theme=dark` |
| font | gothic（標準）／ rounded | `?font=rounded` |
| accent | アクセント色（#なしの16進数） | `?accent=e0567a` |
| year | on（標準）／ off | `?year=off` |

組み合わせ例：`clock/?theme=dark&font=rounded`

## 請求書・領収書（invoice）

Notionの請求書データベースから、デザインされた請求書・領収書（A4）を表示してPDFに保存するページです。埋め込みではなく、Notionの数式列が作るリンクから開いて使います。

URL：`https://jun-say.github.io/notion-widgets/invoice/#type=invoice&no=...&to=...&items=...`

- `type=invoice` で請求書（お振込先・お支払期限つき）、`type=receipt` で領収書。ページ上でも切り替えでき、領収書の日付は `paid`（入金日）を使います。
- データはURLの `#` より後ろで渡すため、サーバーには送られません。
- デザインは3種類（ミニマル／和モダン／ブランド）。前回選んだデザインと色を覚えます。
- 消費税（`tax`）と源泉徴収（`wh`）に対応。源泉徴収は10.21%、100万円を超える部分は20.42%で、1円未満は切り捨て。
- リンクなしで開くと、サンプルデータと受け取れる項目の一覧が表示されます。

主な項目：`type` `no` `date` `paid` `due` `to` `hon` `subject` `for` `items`（行は `|`、品名・数量・単価は `~` で区切る）`tax` `wh` `whbase` `from` `addr` `tel` `mail` `reg` `bank` `seal` `sealimg` `note` `pay` `stamp` `design` `color`

天気データ：[Open-Meteo](https://open-meteo.com/)（CC BY 4.0）
