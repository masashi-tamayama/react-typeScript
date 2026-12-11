/** TypeScriptの基本の型 */

// boolean
let bool: boolean = true;

// number 数値
let num: number = 0;

// string 文字
let str: string = "A";

// Array 配列
let arr1: Array<number> = [0, 1, 2];
let arr2: number[] = [0, 1, 2];

// tuple
let tuple: [number, string] = [0, "A"];

// any 何でも屋、極力使用しない！
let any1: any = false;

// void 何も返さない
const funcA = (): void => {
  const test = "TEST";
};

// null 値が意図的に空であることを表す
let null1: null = null;

// undefined 値がまだ設定されていない
let undefined1: undefined = undefined;

// object
let obj1: object = {}; // =>こっちは使用しない
let obj2: { id: number; name: string } = { id: 0, name: "AAA" };
