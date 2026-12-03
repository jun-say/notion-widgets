# Notion Widgets

Notionのページに `/embed` で貼って使える、シンプルなウィジェット集です。GitHub Pagesで公開しています。

## タイル（tiles）

ベントー時計のタイルを1枚ずつ使えるウィジェット。Notionの列に並べて自由に配置できます。

| タイル | URL | 専用オプション |
|---|---|---|
| デジタル時計 | `https://jun-say.github.io/notion-widgets/tiles/time/` | `?sec=off` |
| 日付 | `https://jun-say.github.io/notion-widgets/tiles/date/` | — |
| アナログ時計 | `https://jun-say.github.io/notion-widgets/tiles/analog/` | `?hands=orange` `?label=HOME` |
| 日の出・日の入り | `https://jun-say.github.io/notion-widgets/tiles/sun/` | `?city=osaka` |
| 今年の進み | `https://jun-say.github.io/notion-widgets/tiles/year/` | — |

全タイル共通：`?font=rounded`（M PLUS Rounded 1c Black）、`?color=`（orange / blue / red / yellow / green / gray / white / black / navy、または#なしの16進数）、`?frame=on`、`?theme=light|dark`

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
