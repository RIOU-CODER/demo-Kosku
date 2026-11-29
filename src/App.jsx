import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router'
import { daftarKamarAwal, daftarPembayaranAwal } from './data/dataKos'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Beranda from './pages/Beranda'
import Fitur from './pages/Fitur'
import DaftarKamar from './pages/DaftarKamar'
import DetailKamar from './pages/DetailKamar'
import HalamanPenghuni from './pages/HalamanPenghuni'
import Pembayaran from './pages/Pembayaran'
import DemoHooks from './pages/DemoHooks'
import Tentang from './pages/Tentang'
import NotFound from './pages/NotFound'

function App() {
  const [daftarKamar, setDaftarKamar] = useState(daftarKamarAwal)
  const [transaksi, setTransaksi] = useState(daftarPembayaranAwal)

  // Tambah unit kamar baru
  const tambahKamar = (kamarBaru) => {
    setDaftarKamar([...daftarKamar, kamarBaru])
  }

  // Ubah status kamar ke KOSONG (Siap Huni) atau PERBAIKAN
  const ubahStatusKamar = (idKamar, statusBaru) => {
    const kamarTarget = daftarKamar.find((k) => k.id === idKamar)
    if (!kamarTarget) return

    if (kamarTarget.status === 'TERISI' && statusBaru !== 'TERISI') {
      const yakin = window.confirm(
        `Kamar ${kamarTarget.nomor} sedang diisi oleh ${kamarTarget.penghuni}. Mengubah status ke ${statusBaru} akan menghapus data penghuni dan tagihan aktif kamar ini. Lanjutkan?`
      )
      if (!yakin) return
    }

    setDaftarKamar(
      daftarKamar.map((kamar) => {
        if (kamar.id !== idKamar) return kamar

        return {
          ...kamar,
          status: statusBaru,
          penghuni: '-',
          asalKota: '-',
          noHp: '-'
        }
      })
    )

    if (statusBaru !== 'TERISI') {
      setTransaksi(
        transaksi.filter((t) => t.nomorKamar !== kamarTarget.nomor)
      )
    }
  }

  // Ubah tipe kamar yang sudah ada (AC <-> Non-AC) beserta harga & fasilitas utamanya
  const ubahTipeKamar = (idKamar, tipeBaru) => {
    setDaftarKamar(
      daftarKamar.map((kamar) => {
        if (kamar.id !== idKamar) return kamar

        const isAc = tipeBaru === 'AC + Kamar Mandi Dalam'
        const hargaSesuaiTipe = isAc ? 1500000 : 1000000

        const fasilitasDisesuaikan = kamar.fasilitas.map((item) => {
          if (isAc && item === 'Kipas Angin') return 'AC'
          if (!isAc && item === 'AC') return 'Kipas Angin'
          return item
        })

        return {
          ...kamar,
          tipe: tipeBaru,
          harga: hargaSesuaiTipe,
          fasilitas: fasilitasDisesuaikan
        }
      })
    )
  }

  // Edit daftar fasilitas unit kamar
  const updateFasilitasKamar = (idKamar, fasilitasBaru) => {
    setDaftarKamar(
      daftarKamar.map((kamar) =>
        kamar.id === idKamar ? { ...kamar, fasilitas: fasilitasBaru } : kamar
      )
    )
  }

  // Konfirmasi Check-In dari Simulasi Sewa -> sinkron ke Kamar, Penghuni, & Pembayaran
  const konfirmasiSewaKamar = (idKamar, dataSewa) => {
    const kamarTarget = daftarKamar.find((k) => k.id === idKamar)
    if (!kamarTarget) return

    setDaftarKamar(
      daftarKamar.map((kamar) =>
        kamar.id === idKamar
          ? {
              ...kamar,
              status: 'TERISI',
              penghuni: dataSewa.penghuni,
              asalKota: dataSewa.asalKota,
              noHp: dataSewa.noHp
            }
          : kamar
      )
    )

    const transaksiBaru = {
      id: Date.now(),
      nomorKamar: kamarTarget.nomor,
      namaPenghuni: dataSewa.penghuni,
      bulan: dataSewa.bulan,
      tanggalBayar: dataSewa.tanggalMasuk,
      nominal: dataSewa.nominalProrata,
      denda: 0,
      catatan: `Sewa Prorata (${dataSewa.sisaHari} hari)`,
      lunas: dataSewa.lunas
    }

    const tanpaDuplikat = transaksi.filter(
      (t) => !(t.nomorKamar === kamarTarget.nomor && t.bulan === dataSewa.bulan)
    )
    setTransaksi([transaksiBaru, ...tanpaDuplikat])
  }

  return (
    <BrowserRouter>
      <div className="font-sans text-[#333] leading-[1.6] bg-[#f9f9f9] m-0 p-0 box-border min-h-screen flex flex-col">
        <Navbar />

        <main className="flex-1 flex flex-col">
          <Routes>
            <Route
              path="/"
              element={<Beranda daftarKamar={daftarKamar} transaksi={transaksi} />}
            />
            <Route path="/fitur" element={<Fitur />} />
            <Route
              path="/kamar"
              element={
                <DaftarKamar
                  daftarKamar={daftarKamar}
                  tambahKamar={tambahKamar}
                  ubahStatusKamar={ubahStatusKamar}
                  ubahTipeKamar={ubahTipeKamar}
                />
              }
            />
            <Route
              path="/kamar/:id"
              element={
                <DetailKamar
                  daftarKamar={daftarKamar}
                  ubahStatusKamar={ubahStatusKamar}
                  updateFasilitasKamar={updateFasilitasKamar}
                  konfirmasiSewaKamar={konfirmasiSewaKamar}
                />
              }
            />
            <Route
              path="/penghuni"
              element={
                <HalamanPenghuni
                  daftarKamar={daftarKamar}
                  transaksi={transaksi}
                />
              }
            />
            <Route
              path="/pembayaran"
              element={
                <Pembayaran
                  daftarKamar={daftarKamar}
                  transaksi={transaksi}
                  setTransaksi={setTransaksi}
                />
              }
            />
            <Route path="/todo-list" element={<DemoHooks />} />
            <Route path="/demo-hooks" element={<Navigate to="/todo-list" replace />} />
            <Route path="/tentang" element={<Tentang />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App