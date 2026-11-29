import ChecklistTugas from '../components/ChecklistTugas'

function DemoHooks() {
  return (
    <section className="flex-1 py-[50px] px-[40px] bg-[#f9f9f9]">
      <div className="max-w-4xl mx-auto">
        <div className="mb-[25px]">
          <h1 className="text-[1.75rem] font-bold text-[#2c3e50]">
            To-Do List Operasional & Keluhan Kos
          </h1>
          <p className="text-[#555] text-[0.95rem]">
            Catat tugas perawatan rutin maupun laporan keluhan dari penghuni kamar dalam satu daftar kerja.
          </p>
        </div>

        <ChecklistTugas />
      </div>
    </section>
  )
}

export default DemoHooks