import {
  Mail,
  MapPin,
  Phone,
  Clock,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#4b00ff] to-[#1596d4] font-extrabold">
                FS
              </div>

              <div>
                <div className="font-extrabold">
                  Fatshe™
                </div>
                <div className="text-xs text-gray-400">
                  Business Directory
                </div>
              </div>
            </div>

            <p className="text-sm leading-6 text-gray-400">
              Helping customers discover reliable
              service providers and helping businesses
              increase their online visibility.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-lg font-bold">
              Contact Us
            </h3>

            <div className="space-y-4 text-sm text-gray-400">
              <div className="flex gap-3">
                <MapPin className="shrink-0 text-[#1596d4]" size={19} />

                <span>
                  IFEM, Plot NO 2, 2nd Floor,
                  <br />
                  Kapil Vihar, Delhi -110034
                </span>
              </div>

              <a
                href="tel:+918121951331"
                className="flex items-center gap-3 hover:text-white"
              >
                <Phone
                  size={18}
                  className="text-[#1596d4]"
                />
                8121951331
              </a>

              <a
                href="mailto:contact@sheetal.net"
                className="flex items-center gap-3 hover:text-white"
              >
                <Mail
                  size={18}
                  className="text-[#1596d4]"
                />
                contact@sheetal.net
              </a>
            </div>
          </div>

          {/* Office */}
          <div>
            <h3 className="mb-5 text-lg font-bold">
              Office Timings
            </h3>

            <div className="flex gap-3 text-sm text-gray-400">
              <Clock
                size={19}
                className="shrink-0 text-[#1596d4]"
              />

              <div>
                <p>
                  <span className="font-semibold text-white">
                    Monday to Saturday
                  </span>
                  <br />
                  10:00 AM to 8:00 PM
                </p>

                <p className="mt-3">
                  <span className="font-semibold text-white">
                    Sunday
                  </span>
                  <br />
                  Closed
                </p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-lg font-bold">
              Quick Links
            </h3>

            <div className="grid gap-3 text-sm text-gray-400">
              <a
                href="/"
                className="hover:text-white"
              >
                Home
              </a>

              <a
                href="/packers-movers-bangalore"
                className="hover:text-white"
              >
                Packers & Movers Bangalore
              </a>

              <a
                href="/packers-movers-delhi"
                className="hover:text-white"
              >
                Packers & Movers Delhi
              </a>

              <a
                href="/packers-movers-mumbai"
                className="hover:text-white"
              >
                Packers & Movers Mumbai
              </a>

              <a
                href="/advertise-with-us"
                className="hover:text-white"
              >
                Advertise With Us
              </a>

              <a
                href="/contact"
                className="hover:text-white"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-center text-xs text-gray-500 sm:px-6 md:flex-row md:justify-between lg:px-8">
          <p>
            © {new Date().getFullYear()} Fatshe™.
            All Rights Reserved.
          </p>

          <p>
            Business Listing & Packers Movers Directory
          </p>
        </div>
      </div>
    </footer>
  );
}