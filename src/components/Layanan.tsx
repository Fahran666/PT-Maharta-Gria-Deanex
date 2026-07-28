import { Headset, Briefcase, TrendingUp, Bell, MessageSquare, ClipboardList, ShieldCheck } from "lucide-react";

export default function Layanan({ setHalamanAktif }: { setHalamanAktif: (halaman: string) => void }) {
  // Data layanan untuk memudahkan mapping
  const services = [
    {
      title: "Desk Collection",
      desc: "Layanan penagihan melalui telepon, SMS, email, maupun media komunikasi lainnya yang dilakukan oleh tim profesional untuk membantu mengingatkan dan mendorong penyelesaian kewajiban pelanggan.",
      icon: <Headset size={28} />,
      colorClass: "bg-[#1e3a8a]", // Biru tua
    },
    {
      title: "Field Collection",
      desc: "Layanan penagihan melalui kunjungan langsung oleh petugas lapangan yang berpengalaman dengan tetap mengedepankan etika, profesionalisme, dan kepatuhan terhadap regulasi.",
      icon: <Briefcase size={28} />,
      colorClass: "bg-[#dc2626]", // Merah
    },
    {
      title: "Recovery Management",
      desc: "Pendampingan dalam proses penyelesaian piutang bermasalah melalui strategi penagihan yang efektif guna meningkatkan tingkat keberhasilan recovery.",
      icon: <TrendingUp size={28} />,
      colorClass: "bg-orange-500", // Oranye
    },
    {
      title: "Customer Reminder Service",
      desc: "Layanan pengingat pembayaran sebelum jatuh tempo untuk membantu klien meminimalkan keterlambatan pembayaran serta meningkatkan kepatuhan pelanggan.",
      icon: <Bell size={28} />,
      colorClass: "bg-[#1e3a8a]", // Biru tua
    },
    {
      title: "Collection Consulting",
      desc: "Memberikan konsultasi mengenai strategi pengelolaan piutang, penyusunan alur penagihan, serta rekomendasi solusi yang sesuai dengan kebutuhan bisnis klien.",
      icon: <MessageSquare size={28} />,
      colorClass: "bg-[#dc2626]", // Merah
    },
    {
      title: "Reporting & Monitoring",
      desc: "Menyediakan laporan penagihan yang akurat, transparan, dan berkala sehingga klien dapat memantau perkembangan proses collection secara real-time.",
      icon: <ClipboardList size={28} />,
      colorClass: "bg-orange-500", // Oranye
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50/30">
      {/* Header / Breadcrumb Section with Dot Pattern */}
      <section className="relative bg-gray-50/50 py-12 lg:py-16 overflow-hidden border-b border-gray-100">
        <div 
          className="absolute inset-0 opacity-40 pointer-events-none" 
          style={{ backgroundImage: 'radial-gradient(#cbd5e1 2px, transparent 2px)', backgroundSize: '30px 30px' }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1e3a8a] mb-3">Layanan Kami</h1>
          <div className="flex items-center gap-2 text-sm font-semibold">
            <button 
              onClick={() => setHalamanAktif("beranda")}
              className="text-gray-500 hover:text-[#1e3a8a] transition-colors"
            >
              Beranda
            </button>
            <span className="text-gray-400">{'>'}</span>
            <span className="text-[#dc2626]">Layanan Kami</span>
          </div>
        </div>
      </section>

      {/* Main Content: Title & Description */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 text-center">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1e3a8a] mb-4">
          Solusi Penagihan Profesional untuk Hasil yang Optimal
        </h2>
        {/* Garis merah kecil di bawah judul */}
        <div className="w-16 h-1 bg-[#dc2626] mx-auto mb-6 rounded-full" />
        
        <p className="text-gray-600 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed font-medium">
          Kami menyediakan layanan penagihan yang dirancang untuk membantu perusahaan mengelola piutang secara efektif, profesional, dan sesuai dengan ketentuan yang berlaku.
        </p>
      </section>

      {/* Grid Layanan */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 flex gap-5 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className={`w-14 h-14 rounded-full flex items-center justify-center text-white shrink-0 shadow-sm ${service.colorClass}`}>
                {service.icon}
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#1e3a8a] mb-2">{service.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed font-medium">
                  {service.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer Banner Komitmen */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6 sm:gap-8 text-center sm:text-left shadow-sm">
          <div className="w-16 h-16 rounded-full bg-[#1e3a8a] flex items-center justify-center text-white shrink-0 shadow-md">
            <ShieldCheck size={32} />
          </div>
          <p className="text-gray-700 font-medium text-base sm:text-lg leading-relaxed">
            Kami berkomitmen memberikan layanan penagihan terbaik dengan mengedepankan integritas, profesionalisme, dan hasil yang optimal bagi setiap mitra kami.
          </p>
        </div>
      </section>
    </div>
  );
}