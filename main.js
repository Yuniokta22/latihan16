// fungsi untuk mengecek kelulusan siswa
function cekkelulusan() {
  // ambil nilai dari elemen infut
  // diubah menjadi tipe data number
  let nilaiInput = Number(document.getElementById("nilai").value);
  
  // ambil hadir dari elemen infut
  // diubah menjadi tipe data number
  let hadirInput = Number(document.getElementById("hadir").value);
  
  // membuat variabel untuk menyimpan hasil
  let hasil = "";
  
  // validasi infut kosong
  if (!nilaiInput || !hadirInput) {
    hasil = "⚠️ Nilai dan kehadiran harus diisi!"
    
    document.getElementById("hasil").innerHTML = hasil
    document.getElementById("hasil").style.color = "#e74c4c"
    return
  }
  
  // logika pengecekan kelulusan
  if(
    (nilaiInput >= 90 && hadirInput >= 95) || 
    (nilaiInput >= 95 && hadirInput >= 80)
      ||
    (nilaiInput >= 75 && hadirInput >= 98)
  ) {
     // kelulusan dengan bonus
     hasil = "🥳 Selamat, Anda Lulus dengan Bonus!"
      document.getElementById("hasil").style.color = "#a78bfa"
  } else if (nilaiInput >= 80 && hadirInput >= 85) {
    // kelulusan standar
    hasil = "✅️ Lulus."
     document.getElementById("hasil").style.color = "#0000ff"
  } else {
    // tidak lulus
    hasil = "❎️ Tidak Lulus."
     document.getElementById("hasil").style.color = "#008000"
  }
  // tampilkan hasil ke elemen dengan id hasil
  document.getElementById("hasil").innerHTML = hasil
}