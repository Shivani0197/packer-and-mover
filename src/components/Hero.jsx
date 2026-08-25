import { ArrowRight, ShieldCheck } from "lucide-react";
import MovingForm from "./MovingForm";

export default function Hero({
  city = "Bangalore",
  image = "/images/packers-movers.jpg",
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#4300ff] via-[#5000f5] to-[#6b00ff] text-white">
      {/* Decorative blobs */}
      <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-purple-400/20 blur-3xl" />
      <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-blue-400/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left */}
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold backdrop-blur">
              <ShieldCheck size={16} />
              Trusted Packers & Movers Directory
            </div>

            <h1 className="max-w-xl text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Packers & Movers in{" "}
              <span className="text-yellow-300">
                {city}
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-white/80 sm:text-lg">
              Planning to shift your home or office?
              Compare reliable packers and movers, get
              quotes and make your relocation simple.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#quote"
                className="inline-flex items-center gap-2 rounded-full bg-yellow-400 px-6 py-3 font-bold text-gray-900 transition hover:bg-yellow-300"
              >
                Get Free Quote
                <ArrowRight size={18} />
              </a>

              <a
                href="tel:+918121951331"
                className="rounded-full border border-white/30 bg-white/10 px-6 py-3 font-bold backdrop-blur transition hover:bg-white hover:text-purple-700"
              >
                Call 8121951331
              </a>
            </div>
          </div>

          {/* Form */}
          <div id="quote">
            <MovingForm />
          </div>
        </div>
      </div>
    </section>
  );
}