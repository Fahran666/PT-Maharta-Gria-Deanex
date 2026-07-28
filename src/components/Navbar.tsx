import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar({ halamanAktif, setHalamanAktif }: any) {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Daftar menu sekarang menggunakan 'id' yang akan dicocokkan dengan state di App.tsx
  const navItems = [
    { label: "Beranda", id: "beranda" },
    { label: "Tentang Kami", id: "tentang" },
    { label: "Layanan", id: "layanan" },
    { label: "Karir", id: "karir" },
    { label: "Berita", id: "berita" },
    { label: "Kontak", id: "kontak" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
        {/* Logo (Klik logo akan mengarahkan kembali ke Beranda) */}
        <button
          onClick={() => setHalamanAktif("beranda")}
          className="flex items-center text-left"
          aria-label="Kembali ke beranda"
        >
          <img
            src="/logo.png"
            alt="Deanex Connect"
            className="h-14 w-auto sm:h-16"
          />
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setHalamanAktif(item.id)}
              className={`relative text-sm font-medium transition-colors ${
                halamanAktif === item.id
                  ? "text-brand-red"
                  : "text-brand-blue hover:text-brand-red"
              }`}
            >
              {item.label}
              {/* Garis bawah merah hanya muncul untuk menu yang sedang aktif */}
              {halamanAktif === item.id && (
                <span className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-brand-red" />
              )}
            </button>
          ))}
        </nav>

        {/* CTA Button */}
        <button
          onClick={() => setHalamanAktif("kontak")}
          className="hidden rounded-lg bg-brand-red px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-red-700 lg:inline-flex"
        >
          Hubungi Kami
        </button>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex text-brand-blue lg:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="border-t border-gray-100 bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-4">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => {
                  setHalamanAktif(item.id); // Pindah halaman
                  setMobileOpen(false); // Otomatis tutup menu mobile
                }}
                className={`text-sm font-medium text-left ${
                  halamanAktif === item.id ? "text-brand-red" : "text-brand-blue"
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                setHalamanAktif("kontak");
                setMobileOpen(false);
              }}
              className="mt-2 rounded-lg bg-brand-red px-5 py-2.5 text-center text-sm font-semibold text-white"
            >
              Hubungi Kami
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}