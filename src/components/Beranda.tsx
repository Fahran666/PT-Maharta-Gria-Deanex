import { ShieldCheck, Lightbulb, Handshake, Target } from "lucide-react";

export default function Beranda({ setHalamanAktif }: { setHalamanAktif: (halaman: string) => void }) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-white overflow-hidden pt-8 pb-24 lg:pt-12 lg:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-6 z-10">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-brand-blue tracking-tight leading-tight mb-6">
                Mitra Penagihan <span className="text-brand-red">Profesional</span> untuk Hasil yang Optimal
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Menghadirkan layanan collection yang efektif, beretika, dan berorientasi pada penyelesaian terbaik bagi perusahaan maupun pelanggan.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => setHalamanAktif("tentang")}
                  className="bg-brand-red text-white px-8 py-3.5 rounded-full font-semibold shadow-md hover:bg-red-700 transition-colors"
                >
                  Tentang Kami
                </button>
                <button
                  onClick={() => setHalamanAktif("layanan")}
                  className="bg-white text-brand-blue border-2 border-brand-blue px-8 py-3.5 rounded-full font-semibold hover:bg-gray-50 transition-colors"
                >
                  Layanan Kami
                </button>
              </div>
            </div>

            {/* Right Image Container with Curved Shape */}
            <div className="lg:col-span-6 relative">
              <div className="relative w-full h-87.5 sm:h-112.5 lg:h-125 rounded-l-[120px] overflow-hidden shadow-2xl bg-gray-200">
                <img
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80"
                  alt="Call Center Team"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-tr from-brand-blue/20 to-transparent pointer-events-none" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Feature Cards Floating Overlapping Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 sm:-mt-20 relative z-20 mb-20">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Card 1: Profesional */}
          <div className="flex flex-col items-start space-y-3">
            <div className="p-3 bg-blue-50 text-[#1e3a8a] rounded-xl">
              <ShieldCheck size={28} />
            </div>
            <h3 className="text-lg font-bold text-brand-blue">Profesional</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Didukung oleh tim yang berpengalaman dan kompeten di bidangnya.
            </p>
          </div>

          {/* Card 2: Inovatif */}
          <div className="flex flex-col items-start space-y-3">
            <div className="p-3 bg-red-50 text-[#dc2626] rounded-xl">
              <Lightbulb size={28} />
            </div>
            <h3 className="text-lg font-bold text-brand-blue">Inovatif</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Selalu menghadirkan solusi kreatif dan adaptif terhadap kebutuhan klien.
            </p>
          </div>

          {/* Card 3: Terpercaya */}
          <div className="flex flex-col items-start space-y-3">
            <div className="p-3 bg-blue-50 text-[#1e3a8a] rounded-xl">
              <Handshake size={28} />
            </div>
            <h3 className="text-lg font-bold text-brand-blue">Terpercaya</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Menjunjung tinggi integritas dan komitmen dalam setiap layanan yang kami berikan.
            </p>
          </div>

          {/* Card 4: Berorientasi Hasil */}
          <div className="flex flex-col items-start space-y-3">
            <div className="p-3 bg-red-50 text-[#dc2626] rounded-xl">
              <Target size={28} />
            </div>
            <h3 className="text-lg font-bold text-brand-blue">Berorientasi Hasil</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Fokus pada hasil terbaik untuk memberikan nilai lebih bagi klien dan mitra kami.
            </p>
          </div>

        </div>
      </section>

     {/* Mitra Kami Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 text-center">
        <h4 className="text-xs font-bold tracking-widest text-brand-red uppercase mb-2">MITRA KAMI</h4>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-blue mb-12">
          Bekerja sama dengan perusahaan terkemuka
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
          
          {/* Logo 1: Bank Mega */}
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-center h-24 hover:shadow-md transition-shadow">
            <img 
              src="/bank-mega.png" 
              alt="Logo Bank Mega" 
              className="max-h-full max-w-full object-contain" 
            />
          </div>

          {/* Logo 2: Bank Mega Syariah */}
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-center h-24 hover:shadow-md transition-shadow">
            <img 
              src="/bank-mega-syariah.png" 
              alt="Logo Bank Mega Syariah" 
              className="max-h-full max-w-full object-contain" 
            />
          </div>

          {/* Logo 3: Collectius */}
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-center h-24 hover:shadow-md transition-shadow">
             <img 
              src="/collectius.png" 
              alt="Logo Collectius" 
              className="max-h-full max-w-full object-contain" 
            />
          </div>

          {/* Logo 4: Kredivo */}
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-center h-24 hover:shadow-md transition-shadow">
            <img 
              src="/kredivo.png" 
              alt="Logo Kredivo" 
              className="max-h-full max-w-full object-contain" 
            />
          </div>

          {/* Logo 5: PermataBank */}
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-center h-24 hover:shadow-md transition-shadow">
             <img 
              src="/permata-bank.png" 
              alt="Logo Permata Bank" 
              className="max-h-full max-w-full object-contain" 
            />
          </div>

          {/* Logo 6: allo bank */}
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-center h-24 hover:shadow-md transition-shadow">
             <img 
              src="/allo-bank.png" 
              alt="Logo Allo Bank" 
              className="max-h-full max-w-full object-contain" 
            />
          </div>

        </div>
      </section>
    </div>
  );
}