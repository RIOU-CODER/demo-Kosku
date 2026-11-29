import { Link } from 'react-router'

function HalamanPenghuni({ daftarKamar, transaksi }) {
  // Otomatis mengambil kamar yang berstatus TERISI agar 100% sinkron dengan DaftarKamar
  const penghuniAktif = daftarKamar.filter((kamar) => kamar.status === 'TERISI')

  return (
    <section className="flex-1 py-[50px] px-[40px] bg-[#f9f9f9]">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-[25px] flex-wrap gap-[15px]">
          <div>
            <h1 className="text-[1.75rem] font-bold text-[#2c3e50]">
              Direktori Penghuni Kos
            </h1>
            <p className="text-[#555] text-[0.95rem]">
              Data penghuni aktif yang tersinkronisasi langsung dengan unit kamar terisi dan status pembayaran.
            </p>
          </div>
          <Link
            to="/kamar"
            className="bg-[#007bff] text-white px-[16px] py-[8px] rounded-[4px] text-[0.9rem] font-medium hover:bg-blue-600"
          >
            + Atur Penghuni di Daftar Kamar
          </Link>
        </div>

        <div className="bg-[#ffffff] p-[25px] border border-[#ddd] rounded-[6px]">
          {penghuniAktif.length === 0 ? (
            <p className="text-center text-[#555] py-[20px]">
              Belum ada penghuni aktif. Ubah status kamar menjadi "Terisi" di halaman Daftar Kamar.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-[0.95rem]">
                <thead>
                  <tr className="bg-[#2c3e50] text-white">
                    <th className="p-[12px]">Kamar</th>
                    <th className="p-[12px]">Nama Penghuni</th>
                    <th className="p-[12px]">Tipe Kamar</th>
                    <th className="p-[12px]">Asal Kota</th>
                    <th className="p-[12px]">No. HP</th>
                    <th className="p-[12px]">Status Tagihan</th>
                  </tr>
                </thead>
                <tbody>
                  {penghuniAktif.map((kamar) => {
                    const tagihanTerakhir = transaksi.find(
                      (t) => t.nomorKamar === kamar.nomor
                    )

                    return (
                      <tr key={kamar.id} className="border-b border-[#eee] hover:bg-[#f9f9f9]">
                        <td className="p-[12px] font-bold text-[#007bff]">
                          <Link to={`/kamar/${kamar.id}`} className="hover:underline">
                            {kamar.nomor}
                          </Link>
                        </td>
                        <td className="p-[12px] font-medium text-[#333]">{kamar.penghuni}</td>
                        <td className="p-[12px] text-[#555]">{kamar.tipe}</td>
                        <td className="p-[12px] text-[#555]">{kamar.asalKota}</td>
                        <td className="p-[12px] text-[#555]">{kamar.noHp}</td>
                        <td className="p-[12px]">
                          {!tagihanTerakhir ? (
                            <span className="bg-gray-100 text-gray-700 text-[0.8rem] font-medium px-[8px] py-[3px] rounded-[4px]">
                              Belum Dicatat
                            </span>
                          ) : tagihanTerakhir.lunas ? (
                            <span className="bg-green-100 text-green-800 text-[0.8rem] font-semibold px-[8px] py-[3px] rounded-[4px]">
                              Lunas ({tagihanTerakhir.bulan})
                            </span>
                          ) : (
                            <span className="bg-red-100 text-red-800 text-[0.8rem] font-semibold px-[8px] py-[3px] rounded-[4px]">
                              Menunggak
                            </span>
                          )}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default HalamanPenghuni