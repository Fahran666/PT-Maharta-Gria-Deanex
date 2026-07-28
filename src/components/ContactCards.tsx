import { Phone, Building2 } from "lucide-react";

export default function ContactCards() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Phone Card */}
        <div className="flex flex-col items-center rounded-xl border border-gray-100 bg-white p-8 text-center shadow-sm">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-brand-blue">
            <Phone size={28} strokeWidth={1.5} />
          </div>
          <h2 className="mt-5 text-lg font-semibold text-gray-900">Telepon</h2>
          <p className="mt-2 text-3xl font-bold text-brand-blue">
            021-2784-3336
          </p>
          <div className="my-4 h-px w-24 bg-gray-200" />
          <p className="max-w-xs text-sm leading-relaxed text-gray-500">
            Hubungi kami melalui nomor telepon di atas untuk konsultasi dan
            informasi lebih lanjut mengenai layanan penagihan kami.
          </p>
        </div>

        {/* Company Card */}
        <div className="flex flex-col items-center gap-6 rounded-xl bg-brand-light p-8 lg:flex-row lg:items-start lg:text-left">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white text-brand-blue shadow-sm">
            <Building2 size={28} strokeWidth={1.5} />
          </div>
          <div className="text-center lg:text-left">
            <h2 className="text-xl font-bold text-brand-blue">
              PT Maharta Gria Deanex
            </h2>
            <div className="mx-auto my-3 h-1 w-12 rounded-full bg-brand-red lg:mx-0" />
            <p className="text-sm leading-relaxed text-gray-600">
              Kami siap membantu Anda dengan layanan penagihan yang profesional,
              efektif, dan terpercaya. Tim kami berpengalaman menangani berbagai
              kasus penagihan dengan pendekatan yang tepat dan etis.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
