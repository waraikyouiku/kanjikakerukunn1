# 漢字かけるくん

小学校の1026字と、中学で習う1110字を合わせた常用漢字2136字の練習アプリです。
`index.html` をブラウザで開くだけで動きます。

- **れんしゅう**: 選んだ範囲の漢字をランダムに表示。「漢字だけ／熟語／熟語と意味」を切りかえられます（`←` `→` キー対応）
- **ゲーム**: 60秒のタイムアタック。部首モード・画数モード・読みモードを別々に遊べます
- **ランキング**: モードと出題範囲の組み合わせごとに上位10件（このブラウザの中だけに保存）

## データの直し方

テキストエディタで書きかえると、そのままアプリに反映されます。

- `data.js`: 1行が1字。学年・画数・部首・部首の読み・熟語
- `words.js`: 1行が1語。熟語の読みと意味

資料や字体によって部首・画数が違う字は空（画数は0）にしてあり、そのクイズには出ません。使っている辞典に合わせて書き足すと出題されます。

`fonts/` の書体には、アプリで使う文字だけを入れてあります。常用漢字以外を足すと、その字だけ別の書体で表示されます。

## 出典

- 漢字・画数・部首: [KANJIDIC2](https://www.edrdg.org/wiki/index.php/KANJIDIC_Project)、熟語と読み: [JMdict](https://www.edrdg.org/jmdict/j_jmdict.html)（EDRDG、CC BY-SA 4.0）
- 部首の位置: [KanjiVG](https://kanjivg.tagaini.net/)（CC BY-SA 3.0）
- 熟語の意味: [ウィクショナリー日本語版](https://ja.wiktionary.org/)（CC BY-SA 4.0）。一部は書き下ろし
- 書体: [Klee One](https://github.com/fontworks-fonts/Klee)（SIL Open Font License 1.1、`fonts/OFL.txt`）

データはいずれも選択・加工して使っています。`data.js` と `words.js` は CC BY-SA 4.0 で利用できます。
