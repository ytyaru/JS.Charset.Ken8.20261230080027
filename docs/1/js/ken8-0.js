class Youon {// 拗音ぁぃぅぇぉゃゅょ（促音っを除く）
    static get all() {return [...this.gai, ...this.wa]} // index順（外来、日本）
    static get wa() {return [66,68,70]} // 日本語由来(wa=和) ゃゅょ
    static get gai() {return [0,2,4,6,8]} // 外来語由来(gai=外) ぁぃぅぇぉ
}
class Kogaki {// 小書き＝拗音＋促音
    // ぁぃぅぇぉっゃゅょ（0,2,4,6,8,34,66,68,70）
    static get all() {return [...this.youon.gai, ...this.sokuon, ...this.youon.wa]} 
    static get youon() {return Youon}
    static get sokuon() {return [34]}
}
class Oogaki {// 大書き＝全平仮名から小書きを除いた字
    static get seion() {return new Array(82).filter((_,i)=>!this.dakuon.includes(i) && !this.handakuon.includes(i) && !Kogaki.all.includes(i));}
    static get dakuon() {return [11,13,15,17,19,  21,23,25,27,29,  31,33,36,38,40,  47,50,53,56,59]}
    static get handakuon() {return [48, 51, 54, 57, 60]}
}
class Hira {// 平仮名＝大書き＋小書き
    static get oogaki() {return Oogaki}
    static get kogaki() {return Kogaki}
}
export class Ken8 {
    #o;
    constructor() {
        this.#o = {}
        this.#o.S = new Intl.Segmenter('ja',{granularity:'grapheme'});
        // 末尾の改行と半角空白を誤削除しないこと！
        this.#o.T = `ぁあぃいぅうぇえぉおかがきぎくぐけげこごさざしじすずせぜそぞただちぢっつづてでとどなにぬねのはばぱひびぴふぶぷへべぺほぼぽまみむめもゃやゅゆょよらりるれろゎわをんゔァアィイゥウェエォオカガキギクグケゲコゴサザシジスズセゼソゾタダチヂッツヅテデトドナニヌネノハバパヒビピフブプヘベペホボポマミムメモャヤュユョヨラリルレロヮワヲンヴヵヶ〜ー・、。？！…―「」（）　0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz/+,.?!*-'"() 
`;
        this.#o.A = Object.freeze([...this.#o.S.segment(this.#o.T)].map(({segment})=>segment));
        if (256!==new Set(this.#o.A).size) {throw new RangeError(`charset length. expected:256, actual:${this.#o.A.length}.`);}
        this.#o.M = {U:null,K:null};
    }
    get segmenter() {this.#o.S}
    get chars() {return this.#o.A}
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
