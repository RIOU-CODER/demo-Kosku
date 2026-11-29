import { Link } from 'react-router'

function KartuStatistik({ judul, nilai, keterangan, warnaTeks }) {
  return (
    <div className="bg-[#ffffff] p-[22px] border border-[#ddd] rounded-[6px] flex-1 min-w-[220px] text-left">
      <p className="text-[0.85rem] text-[#555] mb-[4px]">{judul}</p>
      <p className={`text-[1.75rem] font-bold ${warnaTeks}`}>{nilai}</p>
      <p className="text-[0.8rem] text-[#888] mt-[4px]">{keterangan}</p>
    </div>
  )
}

function Beranda({ daftarKamar, transaksi }) {
  const totalUnit = daftarKamar.length
  const unitKosong = daftarKamar.filter((k) => k.status === 'KOSONG').length
  const pemasukanLunas = transaksi
    .filter((p) => p.lunas)
    .reduce((total, item) => total + item.nominal + item.denda, 0)

  return (
    <div className="flex-1 flex flex-col">
      <section className="bg-[#ffffff] py-[80px] px-[40px] text-center border-b border-[#eee]">
        <span className="inline-block bg-blue-50 text-[#007bff] text-[0.8rem] font-semibold px-[12px] py-[4px] rounded-[4px] mb-[12px]">
          Sistem Internal Pengelola Kos
        </span>
        <h1 className="text-[2.2rem] font-bold mb-[15px] text-[#2c3e50]">
          Kelola Kos Jadi Lebih Mudah
        </h1>
        <p className="max-w-2xl mx-auto text-[#555] mb-[28px]">
          Aplikasi manajemen kos modern untuk mempermudah pencatatan kamar, pembayaran bulanan, jadwal operasional, dan pengelolaan penghuni secara efisien.
        </p>
        <div className="flex justify-center gap-[12px] flex-wrap">
          <Link
            to="/kamar"
            className="bg-[#007bff] text-white px-[22px] py-[10px] rounded-[6px] font-medium hover:bg-blue-600"
          >
            Kelola Daftar Kamar
          </Link>
          <Link
            to="/todo-list"
            className="bg-[#f9f9f9] text-[#2c3e50] border border-[#ddd] px-[22px] py-[10px] rounded-[6px] font-medium hover:bg-gray-100"
          >
            Buka To-Do List
          </Link>
        </div>
      </section>

      <section className="py-[50px] px-[40px] bg-[#f9f9f9] flex-1">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-[1.4rem] font-bold text-[#2c3e50] mb-[20px]">
            Ringkasan Operasional Kosku
          </h2>
          <div className="flex gap-[20px] flex-wrap">
            <KartuStatistik
              judul="Total Unit Kamar"
              nilai={`${totalUnit} Unit`}
              keterangan="Tersebar di Lantai 1 & Lantai 2"
              warnaTeks="text-[#2c3e50]"
            />
            <KartuStatistik
              judul="Kamar Siap Huni"
              nilai={`${unitKosong} Kamar`}
              keterangan="Status kosong & siap ditempati"
              warnaTeks="text-[#007bff]"
            />
            <KartuStatistik
              judul="Pemasukan Lunas"
              nilai={`Rp${pemasukanLunas.toLocaleString('id-ID')}`}
              keterangan="Termasuk sewa pokok & denda lunas"
              warnaTeks="text-green-600"
            />
          </div>
        </div>
      </section>
    </div>
  )
}

export default Beranda