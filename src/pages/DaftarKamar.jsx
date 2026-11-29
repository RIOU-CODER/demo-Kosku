import { useState } from 'react'
import { Link } from 'react-router'

const FASILITAS_AC = ['AC', 'Kamar Mandi Dalam', 'Kasur Queen', 'Lemari', 'Wi-Fi']
const FASILITAS_NON_AC = ['Kipas Angin', 'Kamar Mandi Dalam', 'Kasur Single', 'Lemari', 'Wi-Fi']

function DaftarKamar({ daftarKamar, tambahKamar, ubahStatusKamar, ubahTipeKamar }) {
  const [filterStatus, setFilterStatus] = useState('SEMUA')
  const [nomorBaru, setNomorBaru] = useState('')
  const [tipeBaru, setTipeBaru] = useState('AC + Kamar Mandi Dalam')
  const [hargaBaru, setHargaBaru] = useState('1500000')
  const [fasilitasBaru, setFasilitasBaru] = useState(FASILITAS_AC)
  const [inputFasilitas, setInputFasilitas] = useState('')
  const [pesanError, setPesanError] = useState('')

  const renderBadgeStatus = (status) => {
    switch (status) {
      case 'KOSONG':
        return (
          <span className="bg-green-100 text-green-800 text-[0.8rem] font-semibold px-[10px] py-[3px] rounded-[4px]">
            Siap Huni
          </span>
        )
      case 'TERISI':
        return (
          <span className="bg-blue-100 text-blue-800 text-[0.8rem] font-semibold px-[10px] py-[3px] rounded-[4px]">
            Terisi
          </span>
        )
      case 'PERBAIKAN':
        return (
          <span className="bg-yellow-100 text-yellow-800 text-[0.8rem] font-semibold px-[10px] py-[3px] rounded-[4px]">
            Perbaikan
          </span>
        )
      default:
        return null
    }
  }

  const handleGantiTipeForm = (tipeDipilih) => {
    setTipeBaru(tipeDipilih)
    if (tipeDipilih === 'AC + Kamar Mandi Dalam') {
      setHargaBaru('1500000')
      setFasilitasBaru(FASILITAS_AC)
    } else {
      setHargaBaru('1000000')
      setFasilitasBaru(FASILITAS_NON_AC)
    }
  }

  const tambahItemFasilitas = () => {
    const teks = inputFasilitas.trim()
    if (!teks) return
    if (!fasilitasBaru.includes(teks)) {
      setFasilitasBaru([...fasilitasBaru, teks])
    }
    setInputFasilitas('')
  }

  const hapusItemFasilitas = (indexHapus) => {
  const namaFasilitas = fasilitasBaru[indexHapus]
  const yakin = window.confirm(
    `Hapus fasilitas "${namaFasilitas}" dari daftar unit baru?`
  )
  if (!yakin) return

  setFasilitasBaru(fasilitasBaru.filter((_, idx) => idx !== indexHapus))
}

  const handleTambahUnit = (e) => {
    e.preventDefault()
    setPesanError('')

    const kode = nomorBaru.trim().toUpperCase()
    if (!kode) {
      setPesanError('Nomor kamar wajib diisi.')
      return
    }

    const sudahAda = daftarKamar.some((k) => k.nomor === kode)
    if (sudahAda) {
      setPesanError(`Unit kamar ${kode} sudah terdaftar!`)
      return
    }

    tambahKamar({
      id: kode,
      nomor: kode,
      lantai: kode.startsWith('B') ? 2 : 1,
      tipe: tipeBaru,
      harga: Number(hargaBaru),
      status: 'KOSONG',
      penghuni: '-',
      asalKota: '-',
      noHp: '-',
      fasilitas: fasilitasBaru
    })

    setNomorBaru('')
    setInputFasilitas('')
  }

  const kamarTersaring =
    filterStatus === 'SEMUA'
      ? daftarKamar
      : daftarKamar.filter((kamar) => kamar.status === filterStatus)

  return (
    <section className="flex-1 py-[50px] px-[40px] bg-[#f9f9f9]">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-[25px] flex-wrap gap-[15px]">
          <div>
            <h1 className="text-[1.75rem] font-bold text-[#2c3e50]">
              Daftar Unit Kamar Kos
            </h1>
            <p className="text-[#555] text-[0.95rem]">
              Tambah unit, atur tipe & fasilitas kamar, atau buka Detail & Simulasi Sewa untuk check-in penghuni.
            </p>
          </div>

          <div className="flex gap-[8px] flex-wrap">
            {[
              { kode: 'SEMUA', label: 'Semua' },
              { kode: 'KOSONG', label: 'Siap Huni' },
              { kode: 'TERISI', label: 'Terisi' },
              { kode: 'PERBAIKAN', label: 'Perbaikan' }
            ].map((item) => (
              <button
                key={item.kode}
                onClick={() => setFilterStatus(item.kode)}
                className={`px-[12px] py-[6px] rounded-[4px] text-[0.85rem] font-medium cursor-pointer border ${
                  filterStatus === item.kode
                    ? 'bg-[#2c3e50] text-white border-[#2c3e50]'
                    : 'bg-white text-[#555] border-[#ddd] hover:bg-gray-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Form Tambah Unit Kamar + Edit Fasilitas */}
        <form
          onSubmit={handleTambahUnit}
          className="bg-[#ffffff] p-[20px] border border-[#ddd] rounded-[6px] mb-[25px]"
        >
          <div className="flex gap-[12px] flex-wrap items-end">
            <div className="flex-1 min-w-[140px]">
              <label className="block text-[0.85rem] font-medium text-[#555] mb-[4px]">
                Nomor Kamar
              </label>
              <input
                type="text"
                value={nomorBaru}
                onChange={(e) => setNomorBaru(e.target.value)}
                placeholder="Contoh: B-03"
                className="w-full border border-[#ddd] rounded-[4px] px-[10px] py-[7px]"
              />
            </div>

            <div className="flex-1 min-w-[220px]">
              <label className="block text-[0.85rem] font-medium text-[#555] mb-[4px]">
                Tipe Kamar
              </label>
              <select
                value={tipeBaru}
                onChange={(e) => handleGantiTipeForm(e.target.value)}
                className="w-full border border-[#ddd] rounded-[4px] px-[10px] py-[7px] bg-white"
              >
                <option value="AC + Kamar Mandi Dalam">AC + Kamar Mandi Dalam</option>
                <option value="Non-AC + Kamar Mandi Dalam">Non-AC + Kamar Mandi Dalam</option>
              </select>
            </div>

            <div className="flex-1 min-w-[150px]">
              <label className="block text-[0.85rem] font-medium text-[#555] mb-[4px]">
                Harga / Bulan (Rp)
              </label>
              <input
                type="number"
                value={hargaBaru}
                onChange={(e) => setHargaBaru(e.target.value)}
                className="w-full border border-[#ddd] rounded-[4px] px-[10px] py-[7px]"
              />
            </div>

            <button
              type="submit"
              className="bg-[#007bff] text-white px-[18px] py-[8px] rounded-[4px] font-medium hover:bg-blue-600 cursor-pointer"
            >
              + Tambah Unit
            </button>
          </div>

          {/* Editor Fasilitas untuk Unit Baru */}
          <div className="mt-[15px] pt-[14px] border-t border-[#eee]">
            <label className="block text-[0.82rem] font-semibold text-[#555] mb-[8px]">
              Edit Fasilitas Unit Baru:
            </label>
            <div className="flex gap-[8px] flex-wrap mb-[10px]">
              {fasilitasBaru.map((item, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-[6px] bg-[#f9f9f9] border border-[#ddd] px-[10px] py-[4px] rounded-[4px] text-[0.82rem] text-[#333]"
                >
                  {item}
                  <button
                    type="button"
                    onClick={() => hapusItemFasilitas(idx)}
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
                value={inputFasilitas}
                onChange={(e) => setInputFasilitas(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    tambahItemFasilitas()
                  }
                }}
                placeholder="Tambah fasilitas lain (misal: Water Heater)..."
                className="flex-1 border border-[#ddd] rounded-[4px] px-[10px] py-[5px] text-[0.85rem]"
              />
              <button
                type="button"
                onClick={tambahItemFasilitas}
                className="bg-[#2c3e50] text-white px-[12px] py-[5px] rounded-[4px] text-[0.82rem] font-medium hover:bg-slate-700 cursor-pointer"
              >
                + Fasilitas
              </button>
            </div>
          </div>

          {pesanError && (
            <p className="text-red-600 text-[0.85rem] mt-[10px] font-medium">
              {pesanError}
            </p>
          )}
        </form>

        {/* Grid Kartu Kamar */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[20px]">
          {kamarTersaring.map((kamar) => (
            <div
              key={kamar.id}
              className="bg-[#ffffff] p-[22px] border border-[#ddd] rounded-[6px] flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-center mb-[12px]">
                  <span className="text-[1.2rem] font-bold text-[#2c3e50]">
                    Kamar {kamar.nomor}
                  </span>
                  {renderBadgeStatus(kamar.status)}
                </div>

                {/* Ubah Tipe Kamar yang Sudah Ada */}
                <div className="mb-[8px]">
                  <label className="block text-[0.8rem] font-semibold text-[#555] mb-[3px]">
                    Tipe Kamar:
                  </label>
                  <select
                    value={kamar.tipe}
                    onChange={(e) => ubahTipeKamar(kamar.id, e.target.value)}
                    className="w-full border border-[#ddd] rounded-[4px] px-[8px] py-[5px] text-[0.85rem] bg-white text-[#333]"
                  >
                    <option value="AC + Kamar Mandi Dalam">AC + Kamar Mandi Dalam</option>
                    <option value="Non-AC + Kamar Mandi Dalam">Non-AC + Kamar Mandi Dalam</option>
                  </select>
                </div>

                <p className="text-[0.9rem] text-[#555] mb-[6px]">
                  <strong>Penghuni:</strong> {kamar.penghuni}
                </p>

                {/* Daftar Fasilitas Singkat */}
                <div className="flex gap-[4px] flex-wrap my-[8px]">
                  {kamar.fasilitas.map((fas, i) => (
                    <span
                      key={i}
                      className="bg-[#f9f9f9] border border-[#eee] text-[#555] text-[0.75rem] px-[7px] py-[2px] rounded-[4px]"
                    >
                      {fas}
                    </span>
                  ))}
                </div>

                <p className="text-[1.05rem] font-bold text-[#007bff] mt-[8px] mb-[14px]">
                  Rp{kamar.harga.toLocaleString('id-ID')} / bulan
                </p>

                {/* Ubah Status Unit */}
                <div className="border-t border-[#eee] pt-[12px] mb-[12px]">
                  <label className="block text-[0.8rem] font-semibold text-[#555] mb-[5px]">
                    Ubah Status Unit:
                  </label>
                  <select
                    value={kamar.status}
                    onChange={(e) => ubahStatusKamar(kamar.id, e.target.value)}
                    className="w-full border border-[#ddd] rounded-[4px] px-[8px] py-[6px] text-[0.85rem] bg-[#f9f9f9]"
                  >
                    {kamar.status === 'TERISI' && (
                      <option value="TERISI" disabled>
                        Terisi (Aktif)
                      </option>
                    )}
                    <option value="KOSONG">Siap Huni (Kosong)</option>
                    <option value="PERBAIKAN">Perbaikan</option>
                  </select>
                  <p className="text-[0.75rem] text-[#888] mt-[4px]">
                    {kamar.status === 'TERISI'
                      ? 'Mengubah ke Siap Huni/Perbaikan akan menghapus tagihan aktif kamar ini.'
                      : 'Untuk ubah ke Terisi, masuk ke Detail & Simulasi Sewa.'}
                  </p>
                </div>
              </div>

              <Link
                to={`/kamar/${kamar.id}`}
                className="block text-center bg-[#007bff] text-white py-[8px] rounded-[4px] font-medium hover:bg-blue-600 text-[0.9rem]"
              >
                Detail & Simulasi Sewa
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default DaftarKamar