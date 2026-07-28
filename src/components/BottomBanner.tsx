import { Headset, MessageCircle } from "lucide-react";

export default function BottomBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 lg:px-8">
      <div className="flex flex-col items-center gap-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm md:flex-row md:justify-between md:p-8">
        {/* Left icon */}
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-blue text-white">
          <Headset size={28} />
        </div>

        {/* Center text */}
        <div className="flex-1 text-center md:text-left">
          <h3 className="text-lg font-bold text-brand-blue md:text-xl">
            Kami siap menjadi mitra terbaik untuk solusi penagihan Anda.
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Jangan ragu untuk menghubungi kami kapan saja.
          </p>
        </div>

        {/* Right icon: headset with chat bubble */}
        <div className="relative flex h-14 w-14 shrink-0 items-center justify-center text-brand-blue">
          <Headset size={36} />
          <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-brand-red text-white shadow-sm">
            <MessageCircle size={14} fill="currentColor" />
          </span>
        </div>
      </div>
    </section>
  );
}
