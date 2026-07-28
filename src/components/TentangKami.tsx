import { Users, Lightbulb, Handshake, Target, Binoculars, Flag, ShieldCheck } from "lucide-react";

export default function TentangKami({ setHalamanAktif }: { setHalamanAktif: (halaman: string) => void }) {
  return (
    <div className="min-h-screen bg-white">
      {/* Header / Breadcrumb Section with Dot Pattern */}
      <section className="relative bg-gray-50/50 py-12 lg:py-16 overflow-hidden border-b border-gray-100">
        {/* Decorative Dot Pattern Background */}
        <div 
          className="absolute inset-0 opacity-40 pointer-events-none" 
          style={{ backgroundImage: 'radial-gradient(#cbd5e1 2px, transparent 2px)', backgroundSize: '30px 30px' }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1e3a8a] mb-3">Tentang Kami</h1>
          <div className="flex items-center gap-2 text-sm font-semibold">
            <button 
              onClick={() => setHalamanAktif("beranda")}
              className="text-gray-500 hover:text-[#1e3a8a] transition-colors"
            >
              Beranda
            </button>
            <span className="text-gray-400">{'>'}</span>
            <span className="text-[#dc2626]">Tentang Kami</span>
          </div>
        </div>
      </section>

      {/* Main Content: Deskripsi Perusahaan */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1e3a8a] mb-8 leading-tight max-w-3xl">
          Mitra Terpercaya dalam <br />
          <span className="text-[#dc2626]">Solusi Penagihan Profesional</span>
        </h2>
        
        <div className="space-y-5 text-gray-700 text-base sm:text-lg leading-relaxed max-w-4xl font-medium text-justify">
          <p>
            PT Maharta Gria Deanex merupakan perusahaan yang bergerak di bidang jasa penagihan (collection) profesional dengan komitmen untuk memberikan solusi penagihan yang efektif, etis, dan berorientasi pada hasil.
          </p>
          <p>
            Kami hadir sebagai mitra terpercaya bagi berbagai institusi keuangan dan perusahaan dalam membantu proses penyelesaian piutang secara profesional sesuai dengan ketentuan yang berlaku.
          </p>
          <p>
            Didukung oleh sumber daya manusia yang berpengalaman, sistem operasional yang terstruktur, serta pemanfaatan teknologi terkini, kami senantiasa mengedepankan integritas, transparansi, dan kualitas layanan dalam setiap proses kerja.
          </p>
          <p>
            Kami percaya bahwa penyelesaian yang baik tidak hanya memberikan manfaat bagi klien, tetapi juga tetap menghormati hak dan kenyamanan pelanggan.
          </p>
          <p>
            Dengan semangat profesionalisme, inovasi, dan pelayanan prima, PT Maharta Gria Deanex terus berupaya menjadi perusahaan jasa collection yang terpercaya serta mampu memberikan nilai tambah dan hasil optimal bagi seluruh mitra bisnis di Indonesia.
          </p>
        </div>
      </section>

      {/* Section: Nilai-Nilai Kami */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1e3a8a] mb-12">Nilai-Nilai Kami</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-0 lg:divide-x lg:divide-gray-100">
          
          {/* Card 1: Profesional */}
          <div className="flex flex-col items-center px-6">
            <div className="w-16 h-16 rounded-full bg-[#1e3a8a] flex items-center justify-center text-white mb-6 shadow-md">
              <Users size={32} />
            </div>
            <h4 className="text-lg font-bold text-[#1e3a8a] mb-3">Profesional</h4>
            <p className="text-sm text-gray-600 leading-relaxed font-medium">
              Didukung oleh tim yang berpengalaman dan kompeten di bidangnya.
            </p>
          </div>

          {/* Card 2: Inovatif */}
          <div className="flex flex-col items-center px-6">
            <div className="w-16 h-16 rounded-full bg-[#dc2626] flex items-center justify-center text-white mb-6 shadow-md">
              <Lightbulb size={32} />
            </div>
            <h4 className="text-lg font-bold text-[#1e3a8a] mb-3">Inovatif</h4>
            <p className="text-sm text-gray-600 leading-relaxed font-medium">
              Selalu menghadirkan solusi kreatif dan adaptif terhadap kebutuhan klien.
            </p>
          </div>

          {/* Card 3: Terpercaya */}
          <div className="flex flex-col items-center px-6">
            <div className="w-16 h-16 rounded-full bg-orange-500 flex items-center justify-center text-white mb-6 shadow-md">
              <Handshake size={32} />
            </div>
            <h4 className="text-lg font-bold text-[#1e3a8a] mb-3">Terpercaya</h4>
            <p className="text-sm text-gray-600 leading-relaxed font-medium">
              Menjunjung tinggi integritas dan komitmen dalam setiap layanan yang kami berikan.
            </p>
          </div>

          {/* Card 4: Berorientasi Hasil */}
          <div className="flex flex-col items-center px-6">
            <div className="w-16 h-16 rounded-full bg-[#1e3a8a] flex items-center justify-center text-white mb-6 shadow-md">
              <Target size={32} />
            </div>
            <h4 className="text-lg font-bold text-[#1e3a8a] mb-3">Berorientasi Hasil</h4>
            <p className="text-sm text-gray-600 leading-relaxed font-medium">
              Fokus pada hasil terbaik untuk memberikan nilai lebih bagi klien dan mitra kami.
            </p>
          </div>

        </div>
      </section>

      {/* Section: Visi & Misi */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Card Visi — U-shaped blue border */}
          <div className="relative rounded-3xl overflow-hidden shadow-md flex flex-col" style={{ background: '#1e3a8a' }}>
            {/* The colored U-border is the outer div's background showing through padding */}
            <div className="relative bg-white flex-1" style={{ margin: '0 4px 4px 4px', borderRadius: '1.5rem 1.5rem 1.25rem 1.25rem' }}>
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-30 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#cbd5e1 1.5px, transparent 1.5px)', backgroundSize: '24px 24px', borderRadius: '1.5rem 1.5rem 1.25rem 1.25rem' }} />
              
              <div className="relative z-10 p-8 sm:p-10">
                <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-8">
                  <div className="w-20 h-20 rounded-full bg-[#1e3a8a] flex items-center justify-center text-white shrink-0 shadow-md">
                    <Binoculars size={40} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-3xl font-extrabold text-[#1e3a8a]">Visi</h3>
                    <div className="w-12 h-1 bg-[#1e3a8a]/30 mt-2 rounded"></div>
                  </div>
                </div>
                <p className="text-gray-700 text-lg leading-relaxed font-medium text-justify">
                  Menjadi perusahaan jasa penagihan profesional yang terpercaya, inovatif, dan berorientasi pada solusi terbaik bagi seluruh mitra bisnis di Indonesia.
                </p>
              </div>
            </div>
            {/* Thick blue bottom bar (part of the U) */}
            <div className="h-3 sm:h-4 bg-[#1e3a8a] rounded-b-3xl"></div>
          </div>

          {/* Card Misi — U-shaped red border */}
          <div className="relative rounded-3xl overflow-hidden shadow-md flex flex-col" style={{ background: '#dc2626' }}>
            {/* The colored U-border is the outer div's background showing through padding */}
            <div className="relative bg-white flex-1" style={{ margin: '0 4px 4px 4px', borderRadius: '1.5rem 1.5rem 1.25rem 1.25rem' }}>
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-30 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#cbd5e1 1.5px, transparent 1.5px)', backgroundSize: '24px 24px', borderRadius: '1.5rem 1.5rem 1.25rem 1.25rem' }} />
              
              <div className="relative z-10 p-8 sm:p-10">
                <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-8">
                  <div className="w-20 h-20 rounded-full bg-[#dc2626] flex items-center justify-center text-white shrink-0 shadow-md">
                    <Flag size={40} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-3xl font-extrabold text-[#dc2626]">Misi</h3>
                    <div className="w-12 h-1 bg-[#dc2626]/30 mt-2 rounded"></div>
                  </div>
                </div>
                <ul className="space-y-5">
                  {[
                    "Memberikan layanan penagihan yang profesional, efektif, dan sesuai regulasi.",
                    "Menjunjung tinggi integritas, etika, dan kepuasan mitra.",
                    "Mengembangkan kompetensi sumber daya manusia secara berkelanjutan.",
                    "Memanfaatkan teknologi untuk meningkatkan kualitas layanan dan produktivitas.",
                    "Membangun hubungan kerja sama jangka panjang yang saling menguntungkan dengan seluruh mitra."
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-4">
                      <span className="w-6 h-6 rounded-full bg-[#dc2626] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 shadow-sm">
                        {index + 1}
                      </span>
                      <span className="text-gray-700 font-medium leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            {/* Thick red bottom bar (part of the U) */}
            <div className="h-3 sm:h-4 bg-[#dc2626] rounded-b-3xl"></div>
          </div>

        </div>
      </section>

      {/* Footer Banner Komitmen */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="bg-gray-50 rounded-2xl border border-gray-100 p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6 sm:gap-8 text-center sm:text-left shadow-sm">
          <div className="w-16 h-16 rounded-full bg-[#1e3a8a] flex items-center justify-center text-white shrink-0 shadow-md">
            <ShieldCheck size={32} />
          </div>
          <p className="text-[#1e3a8a] font-bold text-lg leading-relaxed">
            Kami berkomitmen untuk terus memberikan layanan terbaik dengan menjunjung tinggi integritas, profesionalisme, dan kepuasan mitra sebagai landasan utama dalam setiap langkah kami.
          </p>
        </div>
      </section>
    </div>
  );
}