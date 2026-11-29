import { useState } from 'react'

function Pembayaran({ daftarKamar, transaksi, setTransaksi }) {
  const kamarTerisi = daftarKamar.filter((k) => k.status === 'TERISI')
  const tanggalHariIni = new Date().getDate()

  const [filterBayar, setFilterBayar] = useState('SEMUA')
  const [kamarDipilih, setKamarDipilih] = useState('')
  const [bulanDipilih, setBulanDipilih] = useState('Desember 2026')
  const [tanggalJatuhTempo, setTanggalJatuhTempo] = useState(10)
  const [dendaManual, setDendaManual] = useState(0)
  const [statusBayarBaru, setStatusBayarBaru] = useState('LUNAS')
  const [pesanError, setPesanError] = useState('')

  // State untuk edit nominal denda manual langsung di baris tabel
  const [idEditDenda, setIdEditDenda] = useState(null)
  const [nilaiEditDenda, setNilaiEditDenda] = useState(0)

  const dataKamarTerpilih = kamarTerisi.find((k) => k.nomor === kamarDipilih)
  const hargaSewaTerpilih = dataKamarTerpilih ? dataKamarTerpilih.harga : 0

  // Nominal denda manual, sedangkan status dendanya otomatis mengikuti nominal
  const nominalDenda = Math.max(0, Number(dendaManual) || 0)
  const statusDendaOtomatis = nominalDenda > 0 ? 'Kena Denda' : 'Tanpa Denda'
  const estimasiTotal = hargaSewaTerpilih + nominalDenda

  const totalTerkumpul = transaksi
    .filter((t) => t.lunas)
    .reduce((acc, item) => acc + item.nominal + item.denda, 0)

  const totalMenunggak = transaksi
    .filter((t) => !t.lunas)
    .reduce((acc, item) => acc + item.nominal + item.denda, 0)

  const toggleStatusLunas = (idTarget) => {
    setTransaksi(
      transaksi.map((item) =>
        item.id === idTarget ? { ...item, lunas: !item.lunas } : item
      )
    )
  }

  const mulaiEditDenda = (item) => {
    setIdEditDenda(item.id)
    setNilaiEditDenda(item.denda)
  }

  const simpanEditDenda = (idTarget) => {
    const nominalBaru = Math.max(0, Number(nilaiEditDenda) || 0)
    setTransaksi(
      transaksi.map((item) =>
        item.id === idTarget ? { ...item, denda: nominalBaru } : item
      )
    )
    setIdEditDenda(null)
  }

  const hapusTransaksi = (itemTarget) => {
    const yakin = window.confirm(
      `Yakin ingin menghapus data tagihan Kamar ${itemTarget.nomorKamar} (${itemTarget.namaPenghuni}) periode ${itemTarget.bulan}?`
    )
    if (!yakin) return

    setTransaksi(transaksi.filter((item) => item.id !== itemTarget.id))
  }

  const catatPembayaran = (e) => {
    e.preventDefault()
    setPesanError('')

    if (!dataKamarTerpilih) {
      setPesanError('Pilih kamar yang berstatus Terisi terlebih dahulu.')
      return
    }

    const sudahTercatat = transaksi.some(
      (t) => t.nomorKamar === dataKamarTerpilih.nomor && t.bulan === bulanDipilih
    )
    if (sudahTercatat) {
      setPesanError(
        `Tagihan kamar ${dataKamarTerpilih.nomor} (${dataKamarTerpilih.penghuni}) untuk periode ${bulanDipilih} sudah tercatat.`
      )
      return
    }

    const baru = {
      id: Date.now(),
      nomorKamar: dataKamarTerpilih.nomor,
      namaPenghuni: dataKamarTerpilih.penghuni,
      bulan: bulanDipilih,
      tanggalBayar: Number(tanggalJatuhTempo),
      nominal: dataKamarTerpilih.harga,
      denda: nominalDenda,
      lunas: statusBayarBaru === 'LUNAS'
    }

    setTransaksi([baru, ...transaksi])
    setKamarDipilih('')
    setDendaManual(0)
  }

  const dataTampil = transaksi.filter((item) => {
    if (filterBayar === 'LUNAS') return item.lunas
    if (filterBayar === 'MENUNGGAK') return !item.lunas
    if (filterBayar === 'KENA_DENDA') return item.denda > 0
    return true
  })

  return (
    <section className="flex-1 py-[50px] px-[40px] bg-[#f9f9f9]">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-[1.75rem] font-bold text-[#2c3e50] mb-[8px]">
          Manajemen Pembayaran Sewa
        </h1>
        <p className="text-[#555] text-[0.95rem] mb-[20px]">
          Pencatatan tagihan sewa bulanan dengan nominal denda manual dan status denda otomatis.
        </p>

        {/* Ringkasan Keuangan */}
        <div className="flex gap-[20px] mb-[25px] flex-wrap">
          <div className="flex-1 min-w-[240px] bg-[#ffffff] p-[20px] border border-[#ddd] rounded-[6px]">
            <p className="text-[0.85rem] text-[#555]">Total Kas Masuk (Lunas)</p>
            <p className="text-[1.6rem] font-bold text-green-600">
              Rp{totalTerkumpul.toLocaleString('id-ID')}
            </p>
          </div>
          <div className="flex-1 min-w-[240px] bg-[#ffffff] p-[20px] border border-[#ddd] rounded-[6px]">
            <p className="text-[0.85rem] text-[#555]">Total Tagihan Menunggak</p>
            <p className="text-[1.6rem] font-bold text-red-600">
              Rp{totalMenunggak.toLocaleString('id-ID')}
            </p>
          </div>
        </div>

        {/* Form Catat Pembayaran */}
        <form
          onSubmit={catatPembayaran}
          className="bg-[#ffffff] p-[20px] border border-[#ddd] rounded-[6px] mb-[25px]"
        >
          <div className="bg-blue-50 border border-blue-200 text-[#2c3e50] px-[14px] py-[10px] rounded-[4px] text-[0.85rem] mb-[16px]">
            <strong>Ketentuan Tagihan:</strong> Masukkan nominal <strong>Denda Manual (Rp)</strong> sesuai kebijakan pengelola. Sistem akan otomatis menetapkan <strong>Status Denda</strong> menjadi <strong>Kena Denda</strong> jika nominal &gt; Rp0, atau <strong>Tanpa Denda</strong> jika Rp0.
          </div>

          <div className="flex gap-[12px] flex-wrap items-end">
            <div className="flex-1 min-w-[210px]">
              <label className="block text-[0.85rem] font-medium text-[#555] mb-[4px]">
                Pilih Kamar & Penghuni
              </label>
              <select
                value={kamarDipilih}
                onChange={(e) => setKamarDipilih(e.target.value)}
                className="w-full border border-[#ddd] rounded-[4px] px-[10px] py-[7px] bg-white"
              >
                <option value="">-- Pilih Kamar Terisi --</option>
                {kamarTerisi.map((k) => (
                  <option key={k.id} value={k.nomor}>
                    {k.nomor} - {k.penghuni} (Rp{k.harga.toLocaleString('id-ID')})
                  </option>
                ))}
              </select>
            </div>

            <div className="min-w-[150px]">
              <label className="block text-[0.85rem] font-medium text-[#555] mb-[4px]">
                Periode Bulan
              </label>
              <select
                value={bulanDipilih}
                onChange={(e) => setBulanDipilih(e.target.value)}
                className="w-full border border-[#ddd] rounded-[4px] px-[10px] py-[7px] bg-white"
              >
                <option value="November 2026">November 2026</option>
                <option value="Desember 2026">Desember 2026</option>
                <option value="Januari 2027">Januari 2027</option>
              </select>
            </div>

            <div className="w-[140px]">
              <label className="block text-[0.85rem] font-medium text-[#555] mb-[4px]">
                Tgl Jatuh Tempo
              </label>
              <input
                type="number"
                min="1"
                max="31"
                value={tanggalJatuhTempo}
                onChange={(e) => setTanggalJatuhTempo(e.target.value)}
                className="w-full border border-[#ddd] rounded-[4px] px-[10px] py-[7px]"
              />
            </div>

            <div className="w-[155px]">
              <label className="block text-[0.85rem] font-medium text-[#555] mb-[4px]">
                Nominal Denda (Rp)
              </label>
              <input
                type="number"
                min="0"
                step="5000"
                value={dendaManual}
                onChange={(e) => setDendaManual(e.target.value)}
                placeholder="0"
                className="w-full border border-[#ddd] rounded-[4px] px-[10px] py-[7px]"
              />
            </div>

            <div className="min-w-[155px]">
              <label className="block text-[0.85rem] font-medium text-[#555] mb-[4px]">
                Status Denda (Otomatis)
              </label>
              <div
                className={`border rounded-[4px] px-[10px] py-[7px] text-[0.85rem] font-semibold text-center ${
                  nominalDenda > 0
                    ? 'bg-red-50 border-red-200 text-red-700'
                    : 'bg-gray-100 border-[#ddd] text-[#555]'
                }`}
              >
                {statusDendaOtomatis}
              </div>
            </div>

            <div className="min-w-[130px]">
              <label className="block text-[0.85rem] font-medium text-[#555] mb-[4px]">
                Status Bayar
              </label>
              <select
                value={statusBayarBaru}
                onChange={(e) => setStatusBayarBaru(e.target.value)}
                className="w-full border border-[#ddd] rounded-[4px] px-[10px] py-[7px] bg-white"
              >
                <option value="LUNAS">Lunas</option>
                <option value="MENUNGGAK">Menunggak</option>
              </select>
            </div>

            <button
              type="submit"
              className="bg-[#007bff] text-white px-[18px] py-[8px] rounded-[4px] font-medium hover:bg-blue-600 cursor-pointer"
            >
              + Simpan Tagihan
            </button>
          </div>

          {/* Rincian Otomatis Sebelum Simpan */}
          <div className="mt-[14px] pt-[12px] border-t border-[#eee] flex gap-[20px] flex-wrap text-[0.85rem]">
            <span>
              Sewa Pokok:{' '}
              <strong>Rp{hargaSewaTerpilih.toLocaleString('id-ID')}</strong>
            </span>
            <span>
              Nominal Denda (Manual):{' '}
              <strong className={nominalDenda > 0 ? 'text-red-600' : 'text-[#555]'}>
                Rp{nominalDenda.toLocaleString('id-ID')}
              </strong>
            </span>
            <span>
              Total Dicatat:{' '}
              <strong className="text-[#007bff]">
                Rp{estimasiTotal.toLocaleString('id-ID')}
              </strong>
            </span>
          </div>

          {pesanError && (
            <p className="text-red-600 text-[0.85rem] mt-[8px] font-medium">
              {pesanError}
            </p>
          )}
        </form>

        {/* Filter & Tabel */}
        <div className="bg-[#ffffff] p-[25px] border border-[#ddd] rounded-[6px]">
          <div className="flex gap-[8px] mb-[15px] flex-wrap">
            {[
              { kode: 'SEMUA', label: 'SEMUA' },
              { kode: 'LUNAS', label: 'LUNAS' },
              { kode: 'MENUNGGAK', label: 'MENUNGGAK' },
              { kode: 'KENA_DENDA', label: 'KENA DENDA' }
            ].map((tab) => (
              <button
                key={tab.kode}
                onClick={() => setFilterBayar(tab.kode)}
                className={`px-[12px] py-[5px] rounded-[4px] text-[0.85rem] font-medium cursor-pointer border ${
                  filterBayar === tab.kode
                    ? 'bg-[#2c3e50] text-white border-[#2c3e50]'
                    : 'bg-[#f9f9f9] text-[#555] border-[#ddd]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {dataTampil.length === 0 ? (
            <p className="text-center text-[#555] py-[20px] bg-[#f9f9f9] rounded-[6px] border border-[#eee]">
              Belum ada data tagihan pada kategori ini.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-[0.9rem]">
                <thead>
                  <tr className="bg-[#2c3e50] text-white">
                    <th className="p-[12px]">Kamar</th>
                    <th className="p-[12px]">Penghuni</th>
                    <th className="p-[12px]">Periode & Jatuh Tempo</th>
                    <th className="p-[12px]">Sewa Pokok</th>
                    <th className="p-[12px]">Status Denda</th>
                    <th className="p-[12px]">Nominal Denda</th>
                    <th className="p-[12px]">Total Tagihan</th>
                    <th className="p-[12px]">Status Bayar</th>
                    <th className="p-[12px]">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {dataTampil.map((item) => {
                    const totalBayar = item.nominal + item.denda
                    const kenaDenda = item.denda > 0
                    const lewatJatuhTempo =
                      !item.lunas && tanggalHariIni > item.tanggalBayar

                    return (
                      <tr key={item.id} className="border-b border-[#eee] hover:bg-[#f9f9f9]">
                        <td className="p-[12px] font-bold text-[#007bff]">
                          {item.nomorKamar}
                        </td>
                        <td className="p-[12px]">{item.namaPenghuni}</td>
                        <td className="p-[12px] text-[#555]">
                          {item.bulan}
                          <span className="block text-[0.75rem] text-[#888]">
                            Jatuh Tempo: Tgl {item.tanggalBayar}
                          </span>
                          {lewatJatuhTempo && (
                            <span className="inline-block mt-[2px] bg-amber-100 text-amber-800 text-[0.7rem] font-semibold px-[6px] py-[1px] rounded-[3px]">
                              Lewat Jatuh Tempo
                            </span>
                          )}
                        </td>
                        <td className="p-[12px] text-[#333]">
                          Rp{item.nominal.toLocaleString('id-ID')}
                          {item.catatan && (
                            <span className="block text-[0.75rem] text-[#007bff]">
                              {item.catatan}
                            </span>
                          )}
                        </td>

                        {/* Status Denda Otomatis */}
                        <td className="p-[12px]">
                          {kenaDenda ? (
                            <span className="bg-red-100 text-red-800 text-[0.78rem] font-semibold px-[8px] py-[3px] rounded-[4px] whitespace-nowrap">
                              Kena Denda
                            </span>
                          ) : (
                            <span className="bg-gray-100 text-[#555] text-[0.78rem] font-medium px-[8px] py-[3px] rounded-[4px] whitespace-nowrap">
                              Tanpa Denda
                            </span>
                          )}
                        </td>

                        {/* Nominal Denda Manual (Bisa diedit langsung) */}
                        <td className="p-[12px]">
                          {idEditDenda === item.id ? (
                            <div className="flex items-center gap-[6px]">
                              <input
                                type="number"
                                min="0"
                                step="5000"
                                value={nilaiEditDenda}
                                onChange={(e) => setNilaiEditDenda(e.target.value)}
                                className="w-[95px] border border-[#007bff] rounded-[4px] px-[6px] py-[3px] text-[0.82rem] bg-white"
                              />
                              <button
                                type="button"
                                onClick={() => simpanEditDenda(item.id)}
                                className="text-[0.75rem] bg-[#007bff] text-white px-[8px] py-[4px] rounded-[4px] cursor-pointer"
                              >
                                OK
                              </button>
                            </div>
                          ) : (
                            <div>
                              <span
                                className={
                                  kenaDenda
                                    ? 'font-semibold text-red-600'
                                    : 'text-[#888]'
                                }
                              >
                                Rp{item.denda.toLocaleString('id-ID')}
                              </span>
                              <button
                                type="button"
                                onClick={() => mulaiEditDenda(item)}
                                className="block text-[0.75rem] text-[#007bff] hover:underline cursor-pointer"
                              >
                                Edit Denda
                              </button>
                            </div>
                          )}
                        </td>

                        <td className="p-[12px] font-bold text-[#2c3e50]">
                          Rp{totalBayar.toLocaleString('id-ID')}
                        </td>
                        <td className="p-[12px]">
                          {item.lunas ? (
                            <span className="bg-green-100 text-green-800 text-[0.8rem] font-semibold px-[8px] py-[3px] rounded-[4px]">
                              Lunas
                            </span>
                          ) : (
                            <span className="bg-red-100 text-red-800 text-[0.8rem] font-semibold px-[8px] py-[3px] rounded-[4px]">
                              Menunggak
                            </span>
                          )}
                        </td>
                        <td className="p-[12px]">
                          <div className="flex items-center gap-[10px]">
                            <button
                              onClick={() => toggleStatusLunas(item.id)}
                              className="text-[0.82rem] text-[#007bff] hover:underline cursor-pointer whitespace-nowrap"
                            >
                              Ubah Status
                            </button>
                            <button
                              onClick={() => hapusTransaksi(item)}
                              className="text-[0.82rem] text-red-600 hover:text-red-800 font-medium cursor-pointer"
                            >
                              Hapus
                            </button>
                          </div>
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

export default Pembayaran