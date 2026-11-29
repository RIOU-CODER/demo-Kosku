import { Link } from 'react-router'

function Footer() {
  return (
    <footer className="flex justify-between items-start bg-[#2c3e50] text-[#ffffff] p-[40px] gap-[30px] flex-wrap">
      <div className="flex-1 min-w-[200px]">
        <h3 className="text-[1.17em] font-bold mb-[8px]">Kosku</h3>
        <p className="text-[0.85rem] text-[#bbb]">
          Sistem Manajemen Operasional Rumah Kos Modern.
        </p>
      </div>

      <div className="flex-1 min-w-[200px]">
        <h4 className="font-semibold mb-[8px] text-[0.95rem]">Navigasi Cepat</h4>
        <div className="flex flex-col gap-[4px] text-[0.85rem] text-[#bbb]">
          <Link to="/kamar" className="hover:text-white">Daftar Unit Kamar</Link>
          <Link to="/pembayaran" className="hover:text-white">Laporan Pembayaran</Link>
          <Link to="/demo-hooks" className="hover:text-white">Simulasi React Hooks</Link>
        </div>
      </div>

      <div className="flex-1 min-w-[200px] text-[0.9rem] text-[#bbb]">
        <h4 className="font-semibold mb-[8px] text-white text-[0.95rem]">Kontak Pengelola</h4>
        <p>Email: RIOU-CODER@kosku.app</p>
        <p>Bekasi, Jawa Barat</p>
      </div>
    </footer>
  )
}

export default Footer