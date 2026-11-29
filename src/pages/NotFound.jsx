import { Link } from 'react-router'

function NotFound() {
  return (
    <section className="flex-1 flex flex-col justify-center items-center py-[80px] px-[40px] bg-[#ffffff] text-center">
      <h1 className="text-[3rem] font-bold text-[#2c3e50]">404</h1>
      <p className="text-[#555] mb-[20px]">
        Halaman yang kamu cari tidak tersedia di sistem Kosku.
      </p>
      <Link
        to="/"
        className="bg-[#007bff] text-white px-[20px] py-[9px] rounded-[6px] font-medium hover:bg-blue-600"
      >
        Kembali ke Beranda
      </Link>
    </section>
  )
}

export default NotFound