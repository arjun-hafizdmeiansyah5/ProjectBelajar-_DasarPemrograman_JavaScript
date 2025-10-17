import test from 'node:test';
import assert from 'node:assert';
import sum from './index.js';

// ✅ Skenario 1: Kedua parameter angka positif
test('sum menambahkan dua angka positif dengan benar', () => {
  assert.strictEqual(sum(2, 3), 5);
  assert.strictEqual(sum(10, 5), 15);
});

// ✅ Skenario 2: Salah satu parameter bukan angka
test('sum mengembalikan 0 jika salah satu parameter bukan number', () => {
  assert.strictEqual(sum('2', 3), 0);
  assert.strictEqual(sum(2, '3'), 0);
  assert.strictEqual(sum('a', 'b'), 0);
  assert.strictEqual(sum(null, 2), 0);
  assert.strictEqual(sum(undefined, 2), 0);
});

// ✅ Skenario 3: Salah satu parameter bernilai negatif
test('sum mengembalikan 0 jika salah satu parameter negatif', () => {
  assert.strictEqual(sum(-1, 5), 0);
  assert.strictEqual(sum(5, -1), 0);
  assert.strictEqual(sum(-10, -5), 0);
});

// ✅ Skenario 4: Kedua parameter adalah 0
test('sum mengembalikan 0 jika kedua parameter 0', () => {
  assert.strictEqual(sum(0, 0), 0);
});
