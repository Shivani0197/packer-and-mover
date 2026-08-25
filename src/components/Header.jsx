import { useState } from "react";
import {
  Menu,
  X,
  Phone,
  MessageCircle,
} from "lucide-react";

const navItems = [
  { label: "Home", href: "/" },
  {
    label: "Packers & Movers Bangalore",
    href: "/packers-movers-bangalore",
  },
  {
    label: "Packers & Movers Delhi",
    href: "/packers-movers-delhi",
  },
  {
    label: "Advertise With Us",
    href: "/advertise-with-us",
  },
  {
    label: "Packers & Movers Mumbai",
    href: "/packers-movers-mumbai",
  },
  {
    label: "Skywing Cargo Hyderabad",
    href: "/skywing-cargo-hyderabad",
  },
  {
    label: "Contact Us",
    href: "/contact",
  },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Top Contact Bar */}
      <div className="hidden bg-[#751b72] text-white md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-sm">
          <a
            href="https://wa.me/918121951331"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-green-300 hover:text-white"
          >
            <MessageCircle size={18} />
            WhatsApp Me
          </a>

          <div className="flex items-center gap-6">
            <a href="tel:+918097631623">
              Airtel Number: <b>8097631623</b>
            </a>

            <a href="tel:+918121951331">
              Jio Number: <b>8121951331</b>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 border-b bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-6">
          <a href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#4b00ff] to-[#1596d4] text-lg font-extrabold text-white">
              FS
            </div>

            <div>
              <div className="text-lg font-extrabold leading-none text-gray-900">
                Fatshe™
              </div>
              <div className="text-xs font-medium text-gray-500">
                Business Listing Directory
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.slice(0, 5).map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-gray-700 transition hover:bg-[#1596d4] hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <a
              href="tel:+918121951331"
              className="flex items-center gap-2 rounded-full bg-[#4b00ff] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#3700c7]"
            >
              <Phone size={17} />
              Call Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="rounded-lg bg-gray-100 p-2 lg:hidden"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {open && (
          <div className="border-t bg-white px-4 py-4 lg:hidden">
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-[#1596d4] hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <a
              href="tel:+918121951331"
              className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-[#4b00ff] px-4 py-3 font-bold text-white"
            >
              <Phone size={18} />
              8121951331
            </a>
          </div>
        )}
      </header>
    </>
  );
}