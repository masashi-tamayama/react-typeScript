# react-typeScript

React で TypeScript を使い始めるための基礎練習として作成した学習用アプリです。
税込み金額（金額 × 1.1）を計算する関数を題材に、型の付け方を段階的に試しています。

## 内容

| ファイル | 練習内容 |
| --- | --- |
| `practices/practice1.tsx` | 関数の引数に型を付ける |
| `practices/practice2.tsx` | 関数の戻り値を受け取って使う |
| `practices/practice3.tsx` | 変数に型を付けて戻り値を代入する |
| `practices/practice4.tsx` | `tsconfig.json` で `noImplicitAny` を `false` にし、引数の型を省略してもエラーにならないことを確認する |
| `typeList.ts` | TypeScript の基本の型をまとめたメモ |

各練習はボタンで実行し、結果はブラウザの開発者ツールのコンソールに出力されます。

## 学んだこと

- 基本の型（boolean / number / string / 配列 / タプル / any / void / null / undefined / object）
- 関数の引数・戻り値・変数への型の付け方
- `any` はなるべく使わないこと
- `tsconfig.json` の設定（`strict` / `noImplicitAny`）で型チェックの厳しさが変わること

## 使用技術

- React 18
- TypeScript
- Create React App（react-scripts）
- CodeSandbox で作成

## 使い方

```bash
npm install
npm start
```

ブラウザで `http://localhost:3000/` を開きます。
