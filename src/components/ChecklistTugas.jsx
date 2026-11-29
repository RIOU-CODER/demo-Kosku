import { useState, useEffect } from 'react'

const TUGAS_AWAL = [
  {
    id: 1,
    teks: 'Cek token listrik & meteran air lantai 1',
    kategori: 'Operasional',
    kamar: 'Umum',
    selesai: true
  },
  {
    id: 2,
    teks: 'Keluhan keran kamar mandi bocor',
    kategori: 'Keluhan Penghuni',
    kamar: 'B-02',
    selesai: false
  },
  {
    id: 3,
    teks: 'Jadwal bersihkan area parkir & lorong kos',
    kategori: 'Operasional',
    kamar: 'Umum',
    selesai: false
  }
]

function ChecklistTugas() {
  const [daftarTugas, setDaftarTugas] = useState(() => {
    const tersimpan = localStorage.getItem('kosku_todolist')
    return tersimpan ? JSON.parse(tersimpan) : TUGAS_AWAL
  })

  const [inputBaru, setInputBaru] = useState('')
  const [kategoriBaru, setKategoriBaru] = useState('Operasional')
  const [kamarBaru, setKamarBaru] = useState('')
  const [filterStatus, setFilterStatus] = useState('SEMUA')

  useEffect(() => {
    localStorage.setItem('kosku_todolist', JSON.stringify(daftarTugas))
  }, [daftarTugas])

  const tambahTugas = (e) => {
    e.preventDefault()
    if (inputBaru.trim() === '') return

    const tugasBaru = {
      id: Date.now(),
      teks: inputBaru.trim(),
      kategori: kategoriBaru,
      kamar: kamarBaru.trim() ? kamarBaru.trim().toUpperCase() : 'Umum',
      selesai: false
    }

    setDaftarTugas([tugasBaru, ...daftarTugas])
    setInputBaru('')
    setKamarBaru('')
  }

  const toggleSelesai = (idTarget) => {
    setDaftarTugas(
      daftarTugas.map((item) =>
        item.id === idTarget ? { ...item, selesai: !item.selesai } : item
      )
    )
  }

  const hapusTugas = (itemTarget) => {
    const yakin = window.confirm(
      `Yakin ingin menghapus tugas "${itemTarget.teks}"?`
    )
    if (!yakin) return

    setDaftarTugas(daftarTugas.filter((item) => item.id !== itemTarget.id))
  }

  const hapusYangSelesai = () => {
    const yakin = window.confirm(
      `Yakin ingin menghapus ${jumlahSelesai} tugas yang sudah selesai?`
    )
    if (!yakin) return

    setDaftarTugas(daftarTugas.filter((item) => !item.selesai))
  }

  const jumlahSelesai = daftarTugas.filter((item) => item.selesai).length
  const jumlahAktif = daftarTugas.length - jumlahSelesai

  const tugasTersaring = daftarTugas.filter((item) => {
    if (filterStatus === 'AKTIF') return !item.selesai
    if (filterStatus === 'SELESAI') return item.selesai
    return true
  })

  return (
    <div className="bg-[#ffffff] p-[28px] border border-[#ddd] rounded-[6px]">
      {/* Ringkasan Angka */}
      <div className="flex gap-[15px] mb-[22px] flex-wrap">
        <div className="flex-1 min-w-[140px] bg-[#f9f9f9] p-[14px] rounded-[6px] border border-[#eee]">
          <p className="text-[0.8rem] text-[#555]">Total Tugas</p>
          <p className="text-[1.4rem] font-bold text-[#2c3e50]">{daftarTugas.length}</p>
        </div>
        <div className="flex-1 min-w-[140px] bg-[#f9f9f9] p-[14px] rounded-[6px] border border-[#eee]">
          <p className="text-[0.8rem] text-[#555]">Perlu Dikerjakan</p>
          <p className="text-[1.4rem] font-bold text-[#007bff]">{jumlahAktif}</p>
        </div>
        <div className="flex-1 min-w-[140px] bg-[#f9f9f9] p-[14px] rounded-[6px] border border-[#eee]">
          <p className="text-[0.8rem] text-[#555]">Sudah Selesai</p>
          <p className="text-[1.4rem] font-bold text-green-600">{jumlahSelesai}</p>
        </div>
      </div>

      {/* Form Tambah Tugas / Keluhan */}
      <form
        onSubmit={tambahTugas}
        className="mb-[22px] bg-[#f9f9f9] p-[16px] rounded-[6px] border border-[#eee]"
      >
        <div className="flex gap-[10px] flex-wrap">
          <select
            value={kategoriBaru}
            onChange={(e) => setKategoriBaru(e.target.value)}
            className="border border-[#ddd] rounded-[4px] px-[12px] py-[9px] text-[0.9rem] bg-white text-[#333]"
          >
            <option value="Operasional">Operasional Kos</option>
            <option value="Keluhan Penghuni">Keluhan Penghuni</option>
          </select>

          <input
            type="text"
            value={kamarBaru}
            onChange={(e) => setKamarBaru(e.target.value)}
            placeholder="Kamar (misal: A-01)"
            className="w-[160px] border border-[#ddd] rounded-[4px] px-[12px] py-[9px] text-[0.9rem] bg-white"
          />

          <input
            type="text"
            value={inputBaru}
            onChange={(e) => setInputBaru(e.target.value)}
            placeholder="Tulis tugas operasional atau keluhan penghuni..."
            className="flex-1 min-w-[220px] border border-[#ddd] rounded-[4px] px-[12px] py-[9px] text-[0.9rem] bg-white focus:outline-none focus:border-[#007bff]"
          />

          <button
            type="submit"
            className="bg-[#007bff] text-white px-[20px] py-[9px] rounded-[4px] font-medium hover:bg-blue-600 cursor-pointer"
          >
            + Tambah Tugas
          </button>
        </div>
      </form>

      {/* Filter & Hapus Massal */}
      <div className="flex justify-between items-center mb-[16px] flex-wrap gap-[10px]">
        <div className="flex gap-[8px]">
          {[
            { kode: 'SEMUA', label: 'Semua' },
            { kode: 'AKTIF', label: 'Belum Selesai' },
            { kode: 'SELESAI', label: 'Selesai' }
          ].map((tab) => (
            <button
              key={tab.kode}
              onClick={() => setFilterStatus(tab.kode)}
              className={`px-[12px] py-[5px] rounded-[4px] text-[0.85rem] font-medium cursor-pointer border ${
                filterStatus === tab.kode
                  ? 'bg-[#2c3e50] text-white border-[#2c3e50]'
                  : 'bg-[#f9f9f9] text-[#555] border-[#ddd] hover:bg-gray-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {jumlahSelesai > 0 && (
          <button
            onClick={hapusYangSelesai}
            className="text-[0.82rem] text-red-600 hover:underline font-medium cursor-pointer"
          >
            Hapus Tugas yang Selesai ({jumlahSelesai})
          </button>
        )}
      </div>

      {/* Daftar Tugas */}
      {tugasTersaring.length === 0 ? (
        <p className="text-center text-[#555] py-[28px] bg-[#f9f9f9] rounded-[6px] border border-[#eee]">
          Tidak ada daftar tugas pada kategori ini.
        </p>
      ) : (
        <ul className="flex flex-col gap-[10px]">
          {tugasTersaring.map((item) => (
            <li
              key={item.id}
              className="flex justify-between items-center bg-[#f9f9f9] px-[16px] py-[13px] rounded-[6px] border border-[#eee] gap-[12px]"
            >
              <label className="flex items-center gap-[12px] cursor-pointer flex-1">
                <input
                  type="checkbox"
                  checked={item.selesai}
                  onChange={() => toggleSelesai(item.id)}
                  className="w-[17px] h-[17px] accent-[#007bff] cursor-pointer"
                />
                <div className="flex flex-col sm:flex-row sm:items-center gap-[6px]">
                  <span
                    className={`text-[0.75rem] font-semibold px-[8px] py-[2px] rounded-[4px] w-fit ${
                      item.kategori === 'Keluhan Penghuni'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}
                  >
                    {item.kategori} • {item.kamar}
                  </span>
                  <span
                    className={
                      item.selesai
                        ? 'line-through text-[#888]'
                        : 'text-[#333] font-medium'
                    }
                  >
                    {item.teks}
                  </span>
                </div>
              </label>

              <button
                onClick={() => hapusTugas(item)}
                className="text-[0.85rem] text-red-600 hover:text-red-800 font-medium px-[8px] py-[4px] cursor-pointer"
              >
                Hapus
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default ChecklistTugas