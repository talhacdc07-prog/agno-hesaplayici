import test from 'node:test';
import assert from 'node:assert/strict';
import { gpa } from '../agno.js';

test('donem ortalamasi kredi agirlikli', () => {
  const r = gpa([{ credit: 4, grade: 'AA' }, { credit: 2, grade: 'CC' }]);
  assert.equal(r.semester, (16 + 4) / 6);
  assert.equal(r.credits, 6);
});
test('genel ortalama onceki donemleri katar', () => {
  const r = gpa([{ credit: 3, grade: 'BB' }], { gpa: 2, credits: 30 });
  assert.equal(r.cumulative, (9 + 60) / 33);
});
test('gecersiz satirlar yok sayilir, bos liste 0 doner', () => {
  assert.equal(gpa([{ credit: 0, grade: 'AA' }, { credit: 3, grade: 'XX' }]).semester, 0);
});
