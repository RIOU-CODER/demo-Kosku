import { Link } from 'react-router'

function Fitur() {
  const daftarFitur = [
    {
      judul: 'Pencatatan Kamar Real-Time',
      deskripsi: 'Pantau ketersediaan kamar kos berdasarkan status terisi, kosong, atau sedang dalam perbaikan.',
      tautan: '/kamar',
      labelTautan: 'Buka Data Kamar'
    },
    {
      judul: 'Manajemen Pembayaran Sewa',
      deskripsi: 'Catat riwayat pembayaran sewa bulanan penghuni lengkap dengan perhitungan otomatis denda keterlambatan.',
      tautan: '/pembayaran',
      labelTautan: 'Buka Pembayaran'
    },
    {
      judul: 'Direktori Penghuni Terintegrasi',
      deskripsi: 'Akses profil penghuni kos beserta asal kota dan kontak email yang terhubung langsung ke sistem.',
      tautan: '/penghuni',
      labelTautan: 'Lihat Penghuni'
    },
    {
      judul: 'Simulasi Sewa Prorata Harian',
      deskripsi: 'Hitung otomatis biaya sewa harian jika penghuni baru melakukan check-in di pertengahan bulan.',
      tautan: '/kamar/A-02',
      labelTautan: 'Coba Kalkulator Sewa'
    },
    {
      judul: 'Checklist Operasional Harian',
      deskripsi: 'Catat dan pantau tugas perawatan rutin seperti pengecekan token listrik, air, dan kebersihan.',
      tautan: '/demo-hooks',
      labelTautan: 'Buka Checklist'
    },
    {
      judul: 'Counter Kapasitas Hunian',
      deskripsi: 'Simulasi cepat perubahan jumlah penghuni masuk dan keluar untuk melihat sisa kapasitas kamar.',
      tautan: '/demo-hooks',
      labelTautan: 'Buka Counter'
    }
  ]

  return (
    <section className="flex-1 py-[60px] px-[40px] bg-[#f9f9f9]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-[40px]">
          <h1 className="text-[1.8rem] font-bold text-[#2c3e50] mb-[10px]">
            Fitur Unggulan Kosku
          </h1>
          <p className="text-[#555] max-w-xl mx-auto">
            Dirancang khusus untuk memudahkan pemilik maupun pengelola rumah kos dalam mengatur operasional harian.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[20px]">
          {daftarFitur.map((fitur, index) => (
            <div
              key={index}
              className="bg-[#ffffff] p-[25px] border border-[#ddd] rounded-[6px] flex flex-col justify-between"
            >
              <div>
                <h3 className="text-[1.15rem] font-bold mb-[10px] text-[#007bff]">
                  {fitur.judul}
                </h3>
                <p className="text-[#555] text-[0.95rem] mb-[18px]">
                  {fitur.deskripsi}
                </p>
              </div>
              <Link
                to={fitur.tautan}
                className="text-[0.9rem] font-semibold text-[#2c3e50] hover:text-[#007bff]"
              >
                {fitur.labelTautan} →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Fitur