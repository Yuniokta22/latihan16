// fungsi untuk mengecek kelulusan siswa
function cekkelulusan() {
  // ambil nilai dari elemen infut
  // diubah menjadi tipe data number
  let nilaiInfut = Number(document.getElementById("nilai").value);
  
  // ambil hadir dari elemen infut
  // diubah menjadi tipe data number
  let hadirInfut = Number(document.getElementById("hadir").value);
  
  // membuat variabel untuk menyimpan hasil
  let hasil = "";
  
  // validasi infut kosong
  if (!nilaiInfut || !hadirInfut) {
    hasil = "⚠️ Nilai dan kehadiran harus diisi!"
    
    document.getElementById("hasil").innerHTML = hasil
    return
  }
}