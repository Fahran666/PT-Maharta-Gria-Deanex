export default function ContactHeader() {
  return (
    <section className="bg-gray-50 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
        <h1 className="text-3xl font-bold text-brand-blue sm:text-4xl lg:text-5xl">
          Hubungi Kami
        </h1>
        <nav className="mt-4 text-sm text-gray-500" aria-label="Breadcrumb">
          <a href="#" className="transition-colors hover:text-brand-blue">
            Beranda
          </a>
          <span className="mx-2">&gt;</span>
          <span className="text-brand-red">Hubungi Kami</span>
        </nav>
      </div>
    </section>
  );
}
