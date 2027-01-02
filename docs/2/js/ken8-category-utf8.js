import { ken8utf8 } from './ken8-utf8.js';
import { indexies } from './ken8-category.js';

// インデックス配列を文字配列に変換（getter も維持して同じ構造を返す）
const toCharArray = (indices) => Object.freeze(indices.map((idx) => ken8utf8.ary[idx]));

const mapIndicesToChars = (node) => {
  if (Array.isArray(node)) {return toCharArray(node);}
  if (node == null || typeof node !== 'object') {return node;}

  const result = {};
  for (const key of Object.keys(node)) {
    const desc = Object.getOwnPropertyDescriptor(node, key);
    if (desc && typeof desc.get === 'function') {
      // 元のオブジェクトが getter を持つ場合、呼び出し結果を変換してキャッシュ/返却
      Object.defineProperty(result, key, {
        enumerable: true,
        configurable: true,
        get() {
          const val = mapIndicesToChars(node[key]);
          Object.defineProperty(this, key, { value: val, enumerable: true });
          return val;
        },
      });
    } else {
      result[key] = mapIndicesToChars(node[key]);
    }
  }
  return Object.freeze(result);
};
//export {ken8utf8, indexies, ken8utf8indexes: mapIndicesToChars(indexies)};
export {ken8utf8, indexies};
export const ken8utf8indexies = mapIndicesToChars(indexies);
