import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router'

function DetailKamar({
  daftarKamar,
  ubahStatusKamar,
  updateFasilitasKamar,
  konfirmasiSewaKamar
}) {
  const { id } = useParams()
  const navigate = useNavigate()

  const kamar = daftarKamar.find((item) => item.id === id)

  const [fasilitasInput, setFasilitasInput] = useState('')
  const [sisaHari, setSisaHari] = useState(15)
  const [namaBaru, setNamaBaru] = useState('')
  const [noHpBaru, setNoHpBaru] = useState('')
  const [kotaBaru, setKotaBaru] = useState('')
  const [bulanDipilih, setBulanDipilih] = useState('November 2026')
  const [statusBayar, setStatusBayar] = useState('LUNAS')
  const [pesanError, setPesanError] = useState('')
  const [berhasilSewa, setBerhasilSewa] = useState(false)

  if (!kamar) {
    return (
      <section className="flex-1 py-[80px] px-[40px] text-center bg-[#ffffff]">
        <h2 className="text-[1.5rem] font-bold text-[#2c3e50] mb-[10px]">
          Unit Kamar "{id}" Tidak Ditemukan
        </h2>
        <Link to="/kamar" className="text-[#007bff] font-medium underline">
          Kembali ke Daftar Kamar
        </Link>
      </section>
    )
  }

  const hargaHarian = kamar.harga / 30
  const estimasiProrata = Math.ceil(hargaHarian * Number(sisaHari))
  const tanggalMasuk = Math.max(1, 31 - Number(sisaHari))

  const handleTambahFasilitas = () => {
    const teks = fasilitasInput.trim()
    if (!teks) return
    if (!kamar.fasilitas.includes(teks)) {
      updateFasilitasKamar(kamar.id, [...kamar.fasilitas, teks])
    }
    setFasilitasInput('')
  }

  const handleHapusFasilitas = (indexTarget) => {
    const sisaFasilitas = kamar.fasilitas.filter((_, idx) => idx !== indexTarget)
    updateFasilitasKamar(kamar.id, sisaFasilitas)
  }

  const handleKonfirmasiSewa = (e) => {
    e.preventDefault()
    setPesanError('')

    if (!namaBaru.trim()) {
      setPesanError('Nama penghuni wajib diisi.')
      return
    }
    if (!noHpBaru.trim()) {
      setPesanError('Nomor telepon penghuni wajib diisi.')
      return
    }
    if (!kotaBaru.trim()) {
      setPesanError('Asal kota penghuni wajib diisi.')
      return
    }

    konfirmasiSewaKamar(kamar.id, {
      penghuni: namaBaru.trim(),
      noHp: noHpBaru.trim(),
      asalKota: kotaBaru.trim(),
      bulan: bulanDipilih,
      sisaHari: Number(sisaHari),
      tanggalMasuk,
      nominalProrata: estimasiProrata,
      lunas: statusBayar === 'LUNAS'
    })

    setBerhasilSewa(true)
    setNamaBaru('')
    setNoHpBaru('')
    setKotaBaru('')
  }

  return (
    <section className="flex-1 py-[50px] px-[40px] bg-[#f9f9f9]">
      <div className="max-w-3xl mx-auto bg-[#ffffff] p-[30px] border border-[#ddd] rounded-[6px]">
        <button
          onClick={() => navigate('/kamar')}
          className="text-[0.9rem] text-[#007bff] hover:underline mb-[15px] cursor-pointer"
        >
          ← Kembali ke Daftar Kamar
        </button>

        <div className="flex justify-between items-center border-b border-[#eee] pb-[15px] mb-[20px] flex-wrap gap-[10px]">
          <div>
            <h1 className="text-[1.8rem] font-bold text-[#2c3e50]">
              Detail Kamar {kamar.nomor}
            </h1>
            <p className="text-[#555]">
              Lantai {kamar.lantai} • {kamar.tipe} • Status: <strong>{kamar.status}</strong>
            </p>
            <p className="text-[0.9rem] text-[#555] mt-[4px]">
              Penghuni: <strong>{kamar.penghuni}</strong>{' '}
              {kamar.status === 'TERISI' && `(${kamar.noHp} • ${kamar.asalKota})`}
            </p>
          </div>
          <span className="text-[1.3rem] font-bold text-[#007bff]">
            Rp{kamar.harga.toLocaleString('id-ID')} / bln
          </span>
        </div>

        {/* Pengaturan Label Status Siap Huni / Perbaikan */}
        <div className="mb-[20px] bg-[#f9f9f9] p-[16px] rounded-[6px] border border-[#eee]">
          <h3 className="font-bold text-[#2c3e50] text-[0.95rem] mb-[8px]">
            Pengaturan Status Unit (Siap Huni / Perbaikan):
          </h3>
          <div className="flex gap-[10px] flex-wrap">
            <button
              type="button"
              onClick={() => {
                ubahStatusKamar(kamar.id, 'KOSONG')
                setBerhasilSewa(false)
              }}
              className={`px-[14px] py-[6px] rounded-[4px] text-[0.85rem] font-medium border cursor-pointer ${
                kamar.status === 'KOSONG'
                  ? 'bg-green-600 text-white border-green-600'
                  : 'bg-white text-[#333] border-[#ddd] hover:bg-gray-100'
              }`}
            >
              Set Siap Huni (Kosong)
            </button>
            <button
              type="button"
              onClick={() => {
                ubahStatusKamar(kamar.id, 'PERBAIKAN')
                setBerhasilSewa(false)
              }}
              className={`px-[14px] py-[6px] rounded-[4px] text-[0.85rem] font-medium border cursor-pointer ${
                kamar.status === 'PERBAIKAN'
                  ? 'bg-yellow-500 text-white border-yellow-500'
                  : 'bg-white text-[#333] border-[#ddd] hover:bg-gray-100'
              }`}
            >
              Set Perbaikan
            </button>
          </div>
        </div>

        {/* Edit Fasilitas Unit */}
        <div className="mb-[25px] bg-[#f9f9f9] p-[16px] rounded-[6px] border border-[#eee]">
          <h3 className="font-bold text-[#2c3e50] text-[0.95rem] mb-[8px]">
            Edit Fasilitas Unit:
          </h3>
          <div className="flex gap-[8px] flex-wrap mb-[12px]">
            {kamar.fasilitas.map((item, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-[6px] bg-white border border-[#ddd] px-[12px] py-[5px] rounded-[4px] text-[0.85rem] text-[#333]"
              >
                {item}
                <button
                  type="button"
                  onClick={() => handleHapusFasilitas(idx)}
                  className="text-red-500 hover:text-red-700 font-bold cursor-pointer"
                  title="Hapus fasilitas"
                >
                  ×
                </button>
              </span>
            ))}
          </div>

          <div className="flex gap-[8px] max-w-md">
            <input
              type="text"
              value={fasilitasInput}
              onChange={(e) => setFasilitasInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  handleTambahFasilitas()
                }
              }}
              placeholder="Tambah fasilitas unit..."
              className="flex-1 border border-[#ddd] rounded-[4px] px-[10px] py-[6px] text-[0.85rem] bg-white"
            />
            <button
              type="button"
              onClick={handleTambahFasilitas}
              className="bg-[#2c3e50] text-white px-[14px] py-[6px] rounded-[4px] text-[0.85rem] font-medium hover:bg-slate-700 cursor-pointer"
            >
              + Tambah
            </button>
          </div>
        </div>

        {/* Kalkulator Sewa Prorata & Check-In Terintegrasi Pembayaran */}
        <div className="bg-[#f9f9f9] p-[22px] rounded-[6px] border border-[#ddd]">
          <h3 className="font-bold text-[#2c3e50] text-[1.1rem] mb-[6px]">
            Simulasi Biaya Sewa Prorata & Check-In Penghuni
          </h3>
          <p className="text-[0.85rem] text-[#555] mb-[16px]">
            Hitung tagihan awal berdasarkan sisa hari berjalan (30 hari/bulan), lalu konfirmasi sewa untuk otomatis mengubah status kamar menjadi <strong>Terisi</strong> dan mencatat tagihan ke halaman <strong>Pembayaran</strong>.
          </p>

          <div className="bg-white p-[15px] rounded-[6px] border border-[#eee] mb-[18px] flex items-center justify-between flex-wrap gap-[12px]">
            <label className="text-[0.9rem] font-medium text-[#333]">
              Sisa Hari Bulan Ini:
              <input
                type="number"
                min="1"
                max="30"
                value={sisaHari}
                onChange={(e) => setSisaHari(e.target.value)}
                className="ml-[10px] w-[80px] border border-[#ddd] rounded-[4px] px-[10px] py-[6px]"
              />
            </label>
            <div className="text-[1rem] font-bold text-[#2c3e50]">
              Tagihan Awal Prorata:{' '}
              <span className="text-[#007bff] text-[1.15rem]">
                Rp{estimasiProrata.toLocaleString('id-ID')}
              </span>
            </div>
          </div>

          {berhasilSewa && (
            <div className="bg-green-50 border border-green-200 text-green-800 p-[14px] rounded-[6px] mb-[16px] text-[0.9rem]">
              <p className="font-semibold mb-[6px]">
                Kamar {kamar.nomor} berhasil disewakan dan tagihan prorata sudah masuk ke Pembayaran!
              </p>
              <div className="flex gap-[12px] flex-wrap">
                <Link to="/pembayaran" className="text-[#007bff] font-semibold underline">
                  Lihat di Halaman Pembayaran →
                </Link>
                <Link to="/penghuni" className="text-[#007bff] font-semibold underline">
                  Lihat Data Penghuni →
                </Link>
              </div>
            </div>
          )}

          {kamar.status === 'PERBAIKAN' && (
            <p className="text-amber-700 bg-amber-50 border border-amber-200 p-[12px] rounded-[4px] text-[0.85rem]">
              Kamar sedang dalam status <strong>Perbaikan</strong>. Ubah status menjadi <strong>Siap Huni (Kosong)</strong> terlebih dahulu untuk menerima penghuni baru.
            </p>
          )}

          {kamar.status === 'TERISI' && !berhasilSewa && (
            <p className="text-blue-800 bg-blue-50 border border-blue-200 p-[12px] rounded-[4px] text-[0.85rem]">
              Kamar ini saat ini sudah <strong>Terisi</strong> oleh <strong>{kamar.penghuni}</strong> ({kamar.noHp}).
            </p>
          )}

          {kamar.status === 'KOSONG' && (
            <form onSubmit={handleKonfirmasiSewa} className="flex flex-col gap-[12px]">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-[12px]">
                <div>
                  <label className="block text-[0.8rem] font-semibold text-[#555] mb-[4px]">
                    Nama Penghuni <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={namaBaru}
                    onChange={(e) => setNamaBaru(e.target.value)}
                    placeholder="Nama lengkap..."
                    className="w-full border border-[#ddd] rounded-[4px] px-[10px] py-[7px] text-[0.9rem] bg-white"
                  />
                </div>

                <div>
                  <label className="block text-[0.8rem] font-semibold text-[#555] mb-[4px]">
                    No. Telepon / WA <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={noHpBaru}
                    onChange={(e) => setNoHpBaru(e.target.value)}
                    placeholder="0812-xxxx-xxxx"
                    className="w-full border border-[#ddd] rounded-[4px] px-[10px] py-[7px] text-[0.9rem] bg-white"
                  />
                </div>

                <div>
                  <label className="block text-[0.8rem] font-semibold text-[#555] mb-[4px]">
                    Asal Kota <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={kotaBaru}
                    onChange={(e) => setKotaBaru(e.target.value)}
                    placeholder="Contoh: Bekasi"
                    className="w-full border border-[#ddd] rounded-[4px] px-[10px] py-[7px] text-[0.9rem] bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-[12px]">
                <div>
                  <label className="block text-[0.8rem] font-semibold text-[#555] mb-[4px]">
                    Periode Sewa Awal
                  </label>
                  <select
                    value={bulanDipilih}
                    onChange={(e) => setBulanDipilih(e.target.value)}
                    className="w-full border border-[#ddd] rounded-[4px] px-[10px] py-[7px] text-[0.9rem] bg-white"
                  >
                    <option value="November 2026">November 2026</option>
                    <option value="Desember 2026">Desember 2026</option>
                    <option value="Januari 2027">Januari 2027</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[0.8rem] font-semibold text-[#555] mb-[4px]">
                    Status Pembayaran Awal
                  </label>
                  <select
                    value={statusBayar}
                    onChange={(e) => setStatusBayar(e.target.value)}
                    className="w-full border border-[#ddd] rounded-[4px] px-[10px] py-[7px] text-[0.9rem] bg-white"
                  >
                    <option value="LUNAS">Lunas (Bayar di Awal)</option>
                    <option value="MENUNGGAK">Menunggak (Belum Bayar)</option>
                  </select>
                </div>
              </div>

              {pesanError && (
                <p className="text-red-600 text-[0.85rem] font-medium">{pesanError}</p>
              )}

              <button
                type="submit"
                className="bg-[#007bff] text-white py-[10px] px-[18px] rounded-[4px] font-semibold hover:bg-blue-600 cursor-pointer mt-[4px]"
              >
                Konfirmasi Sewa & Catat ke Pembayaran (Rp{estimasiProrata.toLocaleString('id-ID')})
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export default DetailKamar