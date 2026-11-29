import { NavLink, Link } from 'react-router'

function Navbar() {
  const menuNavigasi = [
    { path: '/', label: 'Beranda' },
    { path: '/fitur', label: 'Fitur' },
    { path: '/kamar', label: 'Daftar Kamar' },
    { path: '/penghuni', label: 'Penghuni' },
    { path: '/pembayaran', label: 'Pembayaran' },
    { path: '/todo-list', label: 'To-Do List' },
    { path: '/tentang', label: 'Tentang' }
  ]

  return (
    <header className="bg-[#2c3e50] text-white px-[40px] py-[16px] shadow-sm">
      <div className="max-w-6xl mx-auto flex justify-between items-center flex-wrap gap-[15px]">
        <Link to="/" className="text-[1.4rem] font-bold tracking-wide text-white">
          Kosku<span className="text-[#007bff]">.</span>
        </Link>

        <nav className="flex gap-[18px] flex-wrap items-center">
          {menuNavigasi.map((menu) => (
            <NavLink
              key={menu.path}
              to={menu.path}
              className={({ isActive }) =>
                `text-[0.92rem] font-medium transition-colors ${
                  isActive
                    ? 'text-white border-b-2 border-[#007bff] pb-[3px]'
                    : 'text-gray-300 hover:text-white'
                }`
              }
            >
              {menu.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Navbar