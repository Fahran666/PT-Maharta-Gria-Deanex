import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import ContactHeader from "./components/ContactHeader";
import ContactCards from "./components/ContactCards";
import BottomBanner from "./components/BottomBanner";
import Beranda from "./components/Beranda"; // Jangan lupa import halaman barunya
import TentangKami from "./components/TentangKami";
import Layanan from "./components/Layanan";
import Karir from "./components/Karir";
import Berita from "./components/Berita";

const validHalaman = ["beranda", "tentang", "layanan", "karir", "berita", "kontak"];
const defaultHalaman = "beranda";

function getInitialHalaman() {
  if (typeof window === "undefined") return defaultHalaman;

  // Gunakan sessionStorage agar:
  // - Buka link baru / tab baru → selalu mulai dari "beranda"
  // - Refresh di tab yang sama → tetap di halaman terakhir
  const saved = window.sessionStorage.getItem("halamanAktif");
  return saved && validHalaman.includes(saved) ? saved : defaultHalaman;
}

function App() {
  // State ini berguna sebagai memori untuk mengingat halaman apa yang sedang aktif
  // Kita atur "beranda" sebagai halaman pertama yang terbuka (default)
  const [halamanAktif, setHalamanAktif] = useState<string>(getInitialHalaman);

  useEffect(() => {
    window.sessionStorage.setItem("halamanAktif", halamanAktif);
  }, [halamanAktif]);

  return (
    <div className="min-h-screen bg-white">
      {/* Kita kirim state dan fungsi pengubahnya ke Navbar agar tombol bisa dipencet */}
      <Navbar halamanAktif={halamanAktif} setHalamanAktif={setHalamanAktif} />
      
      <main>
        {/* Jika state berisi 'beranda', tampilkan komponen Beranda */}
        {halamanAktif === "beranda" && (
          <Beranda setHalamanAktif={setHalamanAktif} />
        )}

        {halamanAktif === "tentang" && <TentangKami setHalamanAktif={setHalamanAktif} />}

        {halamanAktif === "layanan" && <Layanan setHalamanAktif={setHalamanAktif} />}

        {halamanAktif === "karir" && <Karir setHalamanAktif={setHalamanAktif} />}

        {halamanAktif === "berita" && <Berita setHalamanAktif={setHalamanAktif} />}

        {/* Jika state berisi 'kontak', tampilkan kumpulan komponen Kontak */}
        {halamanAktif === "kontak" && (
          <>
            <ContactHeader />
            <ContactCards />
            <BottomBanner />
          </>
        )}
      </main>
    </div>
  );
}

export default App;