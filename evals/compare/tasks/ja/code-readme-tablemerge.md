---
domain: code
register: OSSのCLIツールのREADME（日本語、技術文書）
request: tablemergeというCSV結合ツールのREADMEです。「現代のデータ活用において」「本記事では」みたいな記事っぽい書き出しと大げさな表現が気になるので、GitHubのREADMEらしい簡潔な技術文書に直してください。コマンドと仕様は変えないでください。
writer: assistant-authored fixture (not a native human draft; pending native review)
facts:
- ツール名はtablemerge :: tablemerge
- 複数のCSVを結合しキー列で重複を除去 :: 重複を除去 | キー列
- Node.js 20以上が必要 :: Node.js 20
- インストールはnpm install -g tablemerge :: npm install -g tablemerge
- キー列は--keyで指定 :: --key
- 既定では重複した行のうち最初の行を残す :: 最初の行 | --keep
- Shift_JISは--encoding sjisで読み込める :: Shift_JIS | --encoding sjis
- ライセンスはMIT :: MIT
- 最新版0.4.1は2026年11月18日公開 :: 0.4.1 | 2026年11月18日
avoid:
- 処理速度のベンチマーク数値
- 作者の連絡先や寄付先
- 対応していない圧縮形式の説明
- 実際の利用企業名
---
# tablemerge

現代のデータ活用において、CSVファイルの加工は避けて通れません。本記事では、複数のCSVファイルをシームレスに統合する画期的なCLIツール「tablemerge」について解説します。さっそく見ていきましょう。

## 特徴
tablemergeは、複数のCSVを結合し、指定したキー列で重複を除去するツールです。重複した行は、既定では最初の行を残します。`--keep last` を付けると最後の行を残せます。文字コードはUTF-8に対応し、Shift_JISのファイルは `--encoding sjis` で読み込めます。Node.js 20以上が必要です。

## インストール
```
npm install -g tablemerge
```

## 使い方
まず、キー列を `--key` で指定します。次に、読み込むファイルを指定して実行します。最後に、出力されたCSVを確認してください。

```
tablemerge --key 顧客ID --input "./2026-12/*.csv" --out merged.csv
```

一瞬で大量のCSVを1つにまとめられるため、月次の集計作業が必ず楽になります。

## ライセンス
MITライセンスで公開しています。最新版は0.4.1（2026年11月18日公開）です。最後までお読みいただきありがとうございました。
