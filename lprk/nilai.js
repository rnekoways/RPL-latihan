/**
 * Menghitung nilai akhir berbobot: tugas 30%, UTS 30%, UAS 40%.
 * @param {number} tugas - Nilai tugas (0-100)
 * @param {number} uts - Nilai UTS (0-100)
 * @param {number} uas - Nilai UAS (0-100)
 * @returns {number} Nilai akhir dibulatkan 1 desimal
 */
function nilaiAkhir(tugas, uts, uas) {
  const total = tugas * 0.3 + uts * 0.3 + uas * 0.4;
  return Math.round(total * 10) / 10;
}

/**
 * Mengubah nilai angka menjadi huruf mutu.
 * @param {number} nilai - Nilai angka (0-100)
 * @returns {string} Huruf mutu (A, B, C)
 */
function hurufMutu(nilai) {
  if (nilai >= 85) {
    return "A";
  }
  if (nilai >= 70) {
    return "B";
  }
  if (nilai >= 55) {
    return "C";
  }
  if (nilai >= 40) {
    return "D";
  }
  return "E";
}