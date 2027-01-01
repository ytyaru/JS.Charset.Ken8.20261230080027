// 仮名を分類ごとに配列で取得するオブジェクトを生成する。
const KANA_COUNT = 82;
const RAW = Object.freeze({
  youonGai: Object.freeze([0, 2, 4, 6, 8]),
  youonWa: Object.freeze([66, 68, 70]),
  sokuon: Object.freeze([34]),
  dakuon: Object.freeze([
    11, 13, 15, 17, 19,
    21, 23, 25, 27, 29,
    31, 33, 36, 38, 40,
    47, 50, 53, 56, 59,
  ]),
  handakuon: Object.freeze([48, 51, 54, 57, 60]),
});
//const shift = (arr, offset=0) => 0===offset ? arr : arr.map((n) => n + offset);
const shift = (arr, isKata) => isKata ? arr.map((n) => n + offset) : arr;
const getCached = (cache, key, compute) => {
  if (!(key in cache)) {
    cache[key] = Object.freeze(compute());
  }
  return cache[key];
};
const seq = (len, offset) => Object.freeze(Array.from({length:len}, (_, i) => i + offset));
//const makeSeion = (kogakiAll, offset) => Array.from({ length: KANA_COUNT }, (_, i) => i + offset).filter((idx) =>
//const makeSeion = (kogakiAll, offset=0) => seq(KANA_COUNT, offset).filter((idx) =>
const makeSeion = (kogakiAll, isKata) => seq(KANA_COUNT, isKata ? KANA_COUNT : 0).filter((idx) =>
    !RAW.dakuon.includes(idx) &&
    !RAW.handakuon.includes(idx) &&
    !kogakiAll.includes(idx)
);
//const makeYouon = (offset, cache) => Object.freeze({
const makeYouon = (isKata, cache) => Object.freeze({
    get gai() {return getCached(cache, 'youon.gai', () => shift(RAW.youonGai, isKata));},
    get wa() {return getCached(cache, 'youon.wa', () => shift(RAW.youonWa, isKata));},
    get all() {return getCached(cache, 'youon.all', () => [...this.gai, ...this.wa]);},
});
const makeKogaki = (isKata, cache, youon) => Object.freeze({
    get youon() {return youon;},
    get sokuon() {return getCached(cache, 'kogaki.sokuon', () => shift(RAW.sokuon, isKata));},
    get all() {return getCached(cache, 'kogaki.all', () => [...youon.gai, ...this.sokuon, ...youon.wa]);},
});
const makeOogaki = (isKana, cache, kogaki) => Object.freeze({
    get dakuon() {return getCached(cache, 'oogaki.dakuon', () => shift(RAW.dakuon, isKana));},
    get handakuon() {return getCached(cache, 'oogaki.handakuon', () => shift(RAW.handakuon, isKana));},
    get seion() {return getCached(cache, 'oogaki.seion', () => makeSeion(kogaki.all, isKana)}
});
const makeKana = (isKana) => {
    const cache = Object.make(null);
    const youon = makeYouon(isKana, cache);
    const kogaki = makeKogaki(isKana, cache, youon);
    const oogaki = makeOogaki(isKana, cache, kogaki);
    return Object.freeze({
        get oogaki() {return oogaki;},
        get kogaki() {return kogaki;},
    });
}
export const indexies = {
    kana:{hira:makeKana(false), kata:makeKana(true)},
    num:seq(10, 180),
    letter:{up:seq(26, 190), low:seq(26, 216)},
}
/*
export const Kana = Object.freeze({
    hira: makeKana(false),
    kata: makeKana(true),
});
//export const hira = makeKana(0);
//export const kata = makeKana(KANA_COUNT);
//export const Num = Object.freeze(Array.from({length:10}, (_, i) => i + 180));
export const Num = seq(10, 180);
export const Letter = Object.freeze({
    up: seq(26, 190),
    low: seq(26, 216),
});
*/

