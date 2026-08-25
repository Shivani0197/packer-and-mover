import { MessageCircle, Phone } from "lucide-react";

export default function FloatingActions() {
  return (
    <>
      {/* Desktop Quote */}
      <a
        href="#quote"
        className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 rounded-l-lg bg-emerald-500 px-3 py-5 text-xs font-bold text-white shadow-lg md:block"
        style={{
          writingMode: "vertical-rl",
          transform: "translateY(-50%) rotate(180deg)",
        }}
      >
        GET FREE QUOTE
      </a>

      {/* Mobile bottom bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex md:hidden">
        <a
          href="https://wa.me/918121951331"
          target="_blank"
          rel="noreferrer"
          className="flex flex-1 items-center justify-center gap-2 bg-green-500 px-3 py-3 text-sm font-bold text-white"
        >
          <MessageCircle size={18} />
          WhatsApp
        </a>

        <a
          href="tel:+918121951331"
          className="flex flex-1 items-center justify-center gap-2 bg-purple-700 px-3 py-3 text-sm font-bold text-white"
        >
          <Phone size={18} />
          Call Now
        </a>
      </div>
    </>
  );
}