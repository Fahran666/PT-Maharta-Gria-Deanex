import { Headset, User, Mail, Users, CheckCircle2 } from "lucide-react";

export default function Karir({ setHalamanAktif }: { setHalamanAktif: (halaman: string) => void }) {
  return (
    <div className="min-h-screen bg-gray-50/30">
      {/* Header / Breadcrumb Section with Dot Pattern */}
      <section className="relative bg-gray-50/50 py-12 lg:py-16 overflow-hidden border-b border-gray-100">
        <div 
          className="absolute inset-0 opacity-40 pointer-events-none" 
          style={{ backgroundImage: 'radial-gradient(#cbd5e1 2px, transparent 2px)', backgroundSize: '30px 30px' }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1e3a8a] mb-3">Karir</h1>
          <div className="flex items-center gap-2 text-sm font-semibold">
            <button 
              onClick={() => setHalamanAktif("beranda")}
              className="text-gray-500 hover:text-[#1e3a8a] transition-colors"
            >
              Beranda
            </button>
            <span className="text-gray-400">{'>'}</span>
            <span className="text-[#dc2626]">Karir</span>
          </div>
        </div>
      </section>

      {/* Main Content: Title & Description */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 text-center">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1e3a8a] mb-4">
          Bergabung Bersama PT Maharta Gria Deanex
        </h2>
        {/* Garis merah kecil di bawah judul */}
        <div className="w-16 h-1 bg-[#dc2626] mx-auto mb-6 rounded-full" />
        
        <p className="text-gray-600 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed font-medium">
          Kami percaya bahwa kesuksesan perusahaan didukung oleh tim yang profesional, berintegritas,
          dan berorientasi pada hasil. Jika Anda memiliki semangat untuk berkembang dan menyukai tantangan,
          mari bergabung bersama kami.
        </p>
      </section>

      {/* Grid Posisi Pekerjaan */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Card 1: Desk Collection */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-full bg-[#1e3a8a] flex items-center justify-center text-white shrink-0 shadow-sm">
                <Headset size={28} />
              </div>
              <h3 className="text-xl font-bold text-[#1e3a8a]">Desk Collection</h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {/* Job Description */}
              <div>
                <ul className="list-disc ml-5 text-sm text-gray-700 space-y-3 leading-relaxed">
                  <li>Melakukan penagihan melalui telepon kepada pelanggan.</li>
                  <li>Memberikan informasi terkait kewajiban pembayaran.</li>
                  <li>Mencatat hasil komunikasi dan tindak lanjut penagihan.</li>
                </ul>
              </div>
              {/* Kualifikasi */}
              <div>
                <h4 className="text-sm font-bold text-[#dc2626] mb-3">Kualifikasi:</h4>
                <ul className="space-y-3">
                  {[
                    "Minimal SMA/SMK sederajat.",
                    "Mampu berkomunikasi dengan baik.",
                    "Terbiasa menggunakan komputer.",
                    "Berorientasi pada target dan mampu bekerja dalam tim."
                  ].map((item, idx) => (
                    <li key={idx} className="flex gap-2.5 items-start text-sm text-gray-700">
                      <CheckCircle2 className="text-[#1e3a8a] w-4 h-4 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Card 2: Field Collection */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-full bg-[#dc2626] flex items-center justify-center text-white shrink-0 shadow-sm">
                <User size={28} />
              </div>
              <h3 className="text-xl font-bold text-[#1e3a8a]">Field Collection</h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {/* Job Description */}
              <div>
                <ul className="list-disc ml-5 text-sm text-gray-700 space-y-3 leading-relaxed">
                  <li>Melakukan kunjungan kepada pelanggan sesuai area penugasan.</li>
                  <li>Menyampaikan informasi mengenai kewajiban pembayaran.</li>
                  <li>Membuat laporan hasil kunjungan secara berkala.</li>
                </ul>
              </div>
              {/* Kualifikasi */}
              <div>
                <h4 className="text-sm font-bold text-[#dc2626] mb-3">Kualifikasi:</h4>
                <ul className="space-y-3">
                  {[
                    "Minimal SMA/SMK sederajat.",
                    "Memiliki SIM C.",
                    "Bersedia bekerja di lapangan.",
                    "Jujur, disiplin, dan bertanggung jawab."
                  ].map((item, idx) => (
                    <li key={idx} className="flex gap-2.5 items-start text-sm text-gray-700">
                      <CheckCircle2 className="text-[#1e3a8a] w-4 h-4 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Cara Melamar Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
            
            {/* Left: Email Info */}
            <div className="flex gap-5 sm:gap-6 items-start sm:items-center">
              <div className="w-16 h-16 rounded-full bg-[#1e3a8a] flex items-center justify-center text-white shrink-0 shadow-sm">
                <Mail size={32} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#1e3a8a] mb-2">Cara Melamar</h3>
                <p className="text-sm text-gray-700 leading-relaxed mb-3">
                  Kirimkan CV dan dokumen pendukung Anda melalui email <br className="hidden sm:block" />
                  <a href="mailto:mahartagriadeanex@gmail.com" className="font-bold text-[#dc2626] hover:underline">
                    mahartagriadeanex@gmail.com
                  </a> dengan subjek:
                </p>
                <div className="bg-[#0f172a] text-white px-4 py-2 rounded-md inline-block text-sm font-semibold tracking-wide">
                  Nama - Posisi yang Dilamar
                </div>
              </div>
            </div>

            {/* Right: Info Proses */}
            <div className="flex gap-5 sm:gap-6 items-center">
              <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center text-[#1e3a8a] shrink-0 border border-blue-100">
                <Users size={32} />
              </div>
              <p className="text-sm text-gray-700 leading-relaxed font-medium">
                Kami akan menghubungi kandidat yang memenuhi kualifikasi untuk mengikuti proses seleksi.
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}