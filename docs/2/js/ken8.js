//import {ken8utf8} from './ken8-utf8.js';
//import {indexies} from './kana8-category.js';
import {ken8utf8,indexies,ken8utf8indexies} from './ken8-category-utf8.js';
const cate = Object.freeze({
    utf8: ken8utf8indexies,
    ken8: indexies,
});
export class Ken8 {
    #o;
    constructor() {
        this.#o = {}
        this.#o.S = new Intl.Segmenter('ja',{granularity:'grapheme'});
        // 末尾の改行と半角空白を誤削除しないこと！
        /*
        this.#o.T = `ぁあぃいぅうぇえぉおかがきぎくぐけげこごさざしじすずせぜそぞただちぢっつづてでとどなにぬねのはばぱひびぴふぶぷへべぺほぼぽまみむめもゃやゅゆょよらりるれろゎわをんゔァアィイゥウェエォオカガキギクグケゲコゴサザシジスズセゼソゾタダチヂッツヅテデトドナニヌネノハバパヒビピフブプヘベペホボポマミムメモャヤュユョヨラリルレロヮワヲンヴヵヶ〜ー・、。？！…―「」（）　0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz/+,.?!*-'"() 
`;
        this.#o.A = Object.freeze([...this.#o.S.segment(this.#o.T)].map(({segment})=>segment));
        */
        this.#o.T = ken8utf8.text;
        this.#o.A = ken8utf8.ary;
        if (256!==new Set(this.#o.A).size) {throw new RangeError(`charset length. expected:256, actual:${this.#o.A.length}.`);}
        this.#o.M = {U:null,K:null};
    }
    get segmenter() {this.#o.S}
    get chars() {return this.#o.A} // UTF8 list
    get cate() {return cate}
//    get indeies() {return indexies} // カテゴリ別KEN8コード一覧
//    get categories() {return ken8utf8indexies} // カテゴリ別UTF8コード一覧
    getCharOfIdx(i) {
        if (!(Number.isSafeInteger(i) && 0 <= i && i <= 255)) {throw new TypeError(`i is not 0〜255`)}
        return this.#K.get(i);
    }
    getIdxOfChar(ch) {
        if ('string'!==typeof ch) {throw new TypeError(`ch is not string`)}
        const code = this.#U.get(ch);
        if (undefined===code) {throw new TypeError(`Unsupported character: '${ch}'`)}
        return code;
    }
    get #U() {return (this.#o.M.U ??= new Map(this.#o.A.map((c,i)=>[c,i])))}
    get #K() {return (this.#o.M.K ??= new Map(this.#o.A.map((c,i)=>[i,c])))}
    *iterKen8(utf8) {
        if ('string'!==typeof utf8) {throw new TypeError(`utf8`)}
        for (let {segment} of this.#o.S.segment(utf8)) {
            const code = this.#U.get(segment);
            if (undefined===code) {throw new TypeError(`Unsupported character: '${segment}'`)}
            yield code;
//            yield this.getIdxOfChar(segment);
        }
    }
    *iterUtf8(ken8) {
        if (!(ken8 instanceof Uint8Array)) {throw new TypeError(`ken8 is not Uint8Array`)}
        for (let byte of ken8) {
            yield this.#K.get(byte);
        }
    }
    toKen8(utf8) {return new Uint8Array([...this.iterKen8(utf8)])}
    toUtf8(ken8) {return [...this.iterUtf8(ken8)].join('')}
}
