import { describe, test, expect, beforeAll, afterAll, mock } from "bun:test";
import {ken8utf8} from './ken8-utf8.js';
describe('ken8utf8', () => {
    test('defined',()=>expect(ken8utf8).toBeDefined());
    test('str',()=>expect(ken8utf8.str).toBeString());
    test('ary',()=>expect(ken8utf8.ary).toBeArray());
    test('256',()=>expect(ken8utf8.ary.length).toBe(256));
    test('[255]',()=>expect(ken8utf8.ary[255]).toBe('\n'));
    test('[254]',()=>expect(ken8utf8.ary[254]).toBe(' '));
    test('[0]',()=>expect(ken8utf8.ary[0]).toBe('ぁ'));
});
