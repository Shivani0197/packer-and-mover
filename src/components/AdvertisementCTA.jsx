import { Phone } from "lucide-react";

export default function AdvertisementCTA() {
  return (
    <section className="bg-[#1596d4]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-12 sm:px-6 md:flex-row lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-white/70">
            Grow your business
          </p>

          <h2 className="mt-1 text-3xl font-extrabold text-white sm:text-4xl">
            To Place Your Advertisement
          </h2>

          <p className="mt-2 text-white/80">
            Get your moving business in front of
            customers searching online.
          </p>
        </div>

        <a
          href="tel:+918121951331"
          className="flex min-w-[230px] items-center justify-center gap-3 border-2 border-gray-900 px-6 py-5 text-xl font-extrabold text-gray-900 transition hover:bg-gray-900 hover:text-white"
        >
          <Phone size={22} />
          8121951331
        </a>
      </div>
    </section>
  );
}