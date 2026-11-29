export const daftarKamarAwal = [
  {
    id: 'A-01',
    nomor: 'A-01',
    lantai: 1,
    tipe: 'AC + Kamar Mandi Dalam',
    harga: 1500000,
    status: 'TERISI',
    penghuni: 'Budi Santoso',
    asalKota: 'Bekasi',
    noHp: '0812-3456-7890',
    fasilitas: ['AC', 'Kamar Mandi Dalam', 'Kasur Queen', 'Lemari', 'Wi-Fi']
  },
  {
    id: 'A-02',
    nomor: 'A-02',
    lantai: 1,
    tipe: 'Non-AC + Kamar Mandi Dalam',
    harga: 1000000,
    status: 'KOSONG',
    penghuni: '-',
    asalKota: '-',
    noHp: '-',
    fasilitas: ['Kipas Angin', 'Kamar Mandi Dalam', 'Kasur Single', 'Lemari', 'Wi-Fi']
  },
  {
    id: 'A-03',
    nomor: 'A-03',
    lantai: 1,
    tipe: 'AC + Kamar Mandi Dalam',
    harga: 1500000,
    status: 'TERISI',
    penghuni: 'Siti Rahmawati',
    asalKota: 'Bandung',
    noHp: '0813-9876-5432',
    fasilitas: ['AC', 'Kamar Mandi Dalam', 'Kasur Queen', 'Meja Belajar', 'Wi-Fi']
  },
  {
    id: 'B-01',
    nomor: 'B-01',
    lantai: 2,
    tipe: 'AC + Kamar Mandi Dalam',
    harga: 1500000,
    status: 'KOSONG',
    penghuni: '-',
    asalKota: '-',
    noHp: '-',
    fasilitas: ['AC', 'Kamar Mandi Dalam', 'Kasur Queen', 'Lemari', 'Wi-Fi']
  },
  {
    id: 'B-02',
    nomor: 'B-02',
    lantai: 2,
    tipe: 'Non-AC + Kamar Mandi Dalam',
    harga: 1000000,
    status: 'PERBAIKAN',
    penghuni: '-',
    asalKota: '-',
    noHp: '-',
    fasilitas: ['Kipas Angin', 'Kamar Mandi Dalam', 'Kasur Single', 'Lemari', 'Wi-Fi']
  }
]

// Data pembayaran sinkron hanya dengan kamar yang berstatus TERISI di atas
export const daftarPembayaranAwal = [
  {
    id: 1,
    nomorKamar: 'A-01',
    namaPenghuni: 'Budi Santoso',
    bulan: 'November 2026',
    tanggalBayar: 5,
    nominal: 1500000,
    denda: 0,
    lunas: true
  },
  {
    id: 2,
    nomorKamar: 'A-03',
    namaPenghuni: 'Siti Rahmawati',
    bulan: 'November 2026',
    tanggalBayar: 14,
    nominal: 1500000,
    denda: 50000,
    lunas: false
  }
]