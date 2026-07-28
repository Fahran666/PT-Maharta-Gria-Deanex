export default function Berita({ setHalamanAktif }: { setHalamanAktif: (halaman: string) => void }) {
  return (
    <div className="min-h-screen bg-white">
      {/* Header / Breadcrumb Section with Dot Pattern */}
      <section className="relative bg-gray-50/50 py-12 lg:py-16 overflow-hidden border-b border-gray-100">
        <div 
          className="absolute inset-0 opacity-40 pointer-events-none" 
          style={{ backgroundImage: 'radial-gradient(#cbd5e1 2px, transparent 2px)', backgroundSize: '30px 30px' }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1e3a8a] mb-3">Berita</h1>
          <div className="flex items-center gap-2 text-sm font-semibold">
            <button 
              onClick={() => setHalamanAktif("beranda")}
              className="text-gray-500 hover:text-[#1e3a8a] transition-colors"
            >
              Beranda
            </button>
            <span className="text-gray-400">{'>'}</span>
            <span className="text-[#dc2626]">Berita</span>
          </div>
        </div>
      </section>

      {/* Main Content: News Article */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* Left: Image */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden shadow-md border border-gray-100 bg-gray-100">
              {/* PASTIKAN MENGGANTI NAMA FILE GAMBAR DI BAWAH INI SESUAI DENGAN YANG ADA DI FOLDER PUBLIC */}
              <img 
                src="Banner.jpeg" 
                alt="Penghargaan Best Performer 2024" 
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Right: Article Content */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-[#dc2626] font-bold text-sm sm:text-base mb-3">
              20 Februari 2025
            </p>
            
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1e3a8a] mb-6 leading-tight">
              PT Maharta Gria Deanex Raih Penghargaan "Best Performer 2024 by Recovery Rate" dari PT Collectius
            </h2>
            
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed font-medium mb-8 text-justify">
              Bandung, 20 Februari 2025 – PT Maharta Gria Deanex kembali menorehkan prestasi membanggakan dengan meraih penghargaan "Best Performer 2024 by Recovery Rate" yang diberikan oleh PT Collectius dalam acara ECA Yearly Meeting yang berlangsung di Bandung.
            </p>

            {/* Structured Details */}
            <div className="space-y-3 text-sm sm:text-base text-gray-700 mb-8 font-medium">
              <div className="flex">
                <span className="w-32 sm:w-40 shrink-0">Certificate Title</span>
                <span className="mr-3">:</span>
                <span className="text-gray-900">Certificate of Achievement</span>
              </div>
              <div className="flex">
                <span className="w-32 sm:w-40 shrink-0">Awarded To</span>
                <span className="mr-3">:</span>
                <span className="text-gray-900">PT. Maharta Gria Deanex</span>
              </div>
              <div className="flex">
                <span className="w-32 sm:w-40 shrink-0">Achievement</span>
                <span className="mr-3">:</span>
                <span className="text-gray-900">Best Performer 2024 by Recovery Rate</span>
              </div>
              <div className="flex">
                <span className="w-32 sm:w-40 shrink-0">Presented By</span>
                <span className="mr-3">:</span>
                <span className="text-gray-900">PT Collectius</span>
              </div>
              <div className="flex">
                <span className="w-32 sm:w-40 shrink-0">Event</span>
                <span className="mr-3">:</span>
                <span className="text-gray-900">ECA Yearly Meeting</span>
              </div>
              <div className="flex">
                <span className="w-32 sm:w-40 shrink-0">Date & Place</span>
                <span className="mr-3">:</span>
                <span className="text-gray-900">Bandung, 20 February 2025</span>
              </div>
            </div>

            <p className="text-gray-700 text-sm sm:text-base leading-relaxed font-medium text-justify">
              Penghargaan ini merupakan bentuk apresiasi atas kinerja dan dedikasi luar biasa dalam mencapai tingkat recovery rate terbaik sepanjang tahun 2024. Terima kasih kepada seluruh tim atas kerja keras dan komitmennya. Prestasi ini menjadi motivasi bagi kami untuk terus memberikan hasil terbaik bagi klien dan mitra kami.
            </p>
          </div>

        </div>
      </section>
    </div>
  );
}