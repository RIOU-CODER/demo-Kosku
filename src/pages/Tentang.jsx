import { Link } from 'react-router'

function Tentang() {
  const pilarSistem = [
    {
      judul: 'Kontrol Unit Terpusat',
      deskripsi:
        'Memantau status kamar Siap Huni, Terisi, maupun Perbaikan secara langsung lengkap dengan pengaturan tipe dan fasilitas.'
    },
    {
      judul: 'Transparansi Tagihan & Denda',
      deskripsi:
        'Perhitungan sewa prorata harian saat check-in serta pencatatan pembayaran bulanan dengan deteksi denda otomatis.'
    },
    {
      judul: 'Operasional & Tindak Lanjut',
      deskripsi:
        'Seluruh jadwal perawatan rutin dan keluhan fasilitas penghuni terpusat di menu To-Do List agar tidak ada yang terlewat.'
    }
  ]

  return (
    <section className="flex-1 py-[50px] px-[40px] bg-[#f9f9f9]">
      <div className="max-w-5xl mx-auto flex flex-col gap-[25px]">
        {/* Banner Utama */}
        <div className="bg-[#ffffff] p-[35px] border border-[#ddd] rounded-[6px] flex flex-col md:flex-row justify-between items-start md:items-center gap-[20px]">
          <div className="max-w-2xl">
            <span className="inline-block bg-blue-50 text-[#007bff] text-[0.8rem] font-semibold px-[10px] py-[3px] rounded-[4px] mb-[10px]">
              Tentang Aplikasi Kosku
            </span>
            <h1 className="text-[1.85rem] font-bold text-[#2c3e50] mb-[10px]">
              Sistem Manajemen Operasional Rumah Kos Modern
            </h1>
            <p className="text-[#555] text-[0.95rem]">
              Kosku dirancang untuk membantu pemilik dan pengelola kos menggantikan pencatatan buku manual menjadi sistem digital yang terstruktur, cepat, dan terintegrasi antarunit.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col gap-[10px] w-full md:w-auto">
            <Link
              to="/kamar"
              className="text-center bg-[#007bff] text-white px-[20px] py-[10px] rounded-[4px] font-medium hover:bg-blue-600 text-[0.9rem]"
            >
              Kelola Unit Kamar
            </Link>
            <Link
              to="/todo-list"
              className="text-center bg-[#f9f9f9] text-[#2c3e50] border border-[#ddd] px-[20px] py-[10px] rounded-[4px] font-medium hover:bg-gray-100 text-[0.9rem]"
            >
              Buka To-Do List
            </Link>
          </div>
        </div>

        {/* 3 Pilar Keunggulan */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[20px]">
          {pilarSistem.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#ffffff] p-[24px] border border-[#ddd] rounded-[6px]"
            >
              <div className="w-[32px] h-[32px] rounded-[4px] bg-[#2c3e50] text-white font-bold flex items-center justify-center text-[0.9rem] mb-[12px]">
                0{idx + 1}
              </div>
              <h2 className="text-[1.1rem] font-bold text-[#2c3e50] mb-[8px]">
                {item.judul}
              </h2>
              <p className="text-[#555] text-[0.9rem]">{item.deskripsi}</p>
            </div>
          ))}
        </div>

        {/* Detail Properti & Teknologi */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px]">
          <div className="bg-[#ffffff] p-[26px] border border-[#ddd] rounded-[6px]">
            <h3 className="text-[1.15rem] font-bold text-[#2c3e50] mb-[14px] border-b border-[#eee] pb-[10px]">
              Informasi Properti & Pengelola
            </h3>
            <div className="space-y-[8px] text-[0.92rem] text-[#555]">
              <p>
                <strong className="text-[#333]">Nama Sistem:</strong> Kosku Management Dashboard
              </p>
              <p>
                <strong className="text-[#333]">Lokasi Properti:</strong> Bekasi, Jawa Barat
              </p>
              <p>
                <strong className="text-[#333]">Pengembang & Admin:</strong> Ryandra Yusuf
              </p>
              <p>
                <strong className="text-[#333]">Kontak Email:</strong> RIOU-CODER@kosku.app
              </p>
            </div>
          </div>

          <div className="bg-[#ffffff] p-[26px] border border-[#ddd] rounded-[6px]">
            <h3 className="text-[1.15rem] font-bold text-[#2c3e50] mb-[14px] border-b border-[#eee] pb-[10px]">
              Teknologi yang Digunakan
            </h3>
            <p className="text-[#555] text-[0.9rem] mb-[14px]">
              Dibangun dengan arsitektur Single Page Application (SPA) agar perpindahan antarhalaman berjalan instan tanpa reload browser.
            </p>
            <div className="flex gap-[8px] flex-wrap">
              {[
                'React 19',
                'Vite',
                'Tailwind CSS',
                'React Router',
                'React Hooks (useState & useEffect)',
                'LocalStorage Sync'
              ].map((tech) => (
                <span
                  key={tech}
                  className="bg-[#f9f9f9] border border-[#ddd] text-[#2c3e50] text-[0.82rem] font-medium px-[10px] py-[4px] rounded-[4px]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Tentang