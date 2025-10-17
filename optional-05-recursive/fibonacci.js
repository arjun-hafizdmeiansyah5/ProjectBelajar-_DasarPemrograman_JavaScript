function fibonacci(n) {
  // Basis: elemen ke-0 -> [0], elemen ke-1 -> [0, 1]
  if (n === 0) {
    return [0];
  }
  if (n === 1) {
    return [0, 1];
  }

  // Rekursi: ambil deret sebelumnya, lalu tambahkan elemen baru
  const prev = fibonacci(n - 1);
  const nextValue = prev[prev.length - 1] + prev[prev.length - 2];
  return [...prev, nextValue];
}

// Jangan hapus kode di bawah ini!
export default fibonacci;
