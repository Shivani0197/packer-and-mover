import {
  Mail,
  Phone,
  MapPin,
  Clock,
} from "lucide-react";

import Header from "../components/Header";
import AdvertisementCTA from "../components/AdvertisementCTA";
import Footer from "../components/Footer";
import FloatingActions from "../components/FloatingActions";

export default function Contact() {
  return (
    <div>
      <Header />

      <section className="bg-gradient-to-br from-[#4300ff] to-[#5b00ff] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold sm:text-5xl">
            Contact Us
          </h1>

          <p className="mt-4 max-w-xl text-white/80">
            Have a question or want to advertise your
            business? Get in touch with us.
          </p>
        </div>
      </section>

      <main className="py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div>
            <h2 className="text-3xl font-extrabold">
              For all queries contact us
            </h2>

            <div className="mt-8 space-y-6">
              <a
                href="mailto:contact@sheetal.net"
                className="flex items-center gap-4"
              >
                <div className="rounded-xl bg-blue-50 p-3 text-[#1596d4]">
                  <Mail />
                </div>

                <div>
                  <p className="text-sm text-gray-500">
                    Email
                  </p>

                  <p className="font-semibold">
                    contact@sheetal.net
                  </p>
                </div>
              </a>

              <a
                href="tel:+918121951331"
                className="flex items-center gap-4"
              >
                <div className="rounded-xl bg-blue-50 p-3 text-[#1596d4]">
                  <Phone />
                </div>

                <div>
                  <p className="text-sm text-gray-500">
                    Call Us
                  </p>

                  <p className="font-semibold">
                    8121951331
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-blue-50 p-3 text-[#1596d4]">
                  <MapPin />
                </div>

                <div>
                  <p className="text-sm text-gray-500">
                    Address
                  </p>

                  <p className="font-semibold">
                    IFEM, Plot NO 2, 2nd Floor,
                    <br />
                    Kapil Vihar, Delhi -110034
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-blue-50 p-3 text-[#1596d4]">
                  <Clock />
                </div>

                <div>
                  <p className="text-sm text-gray-500">
                    Office Timings
                  </p>

                  <p className="font-semibold">
                    Monday - Saturday: 10 AM - 8 PM
                    <br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-slate-50 p-6 sm:p-8">
            <h3 className="text-2xl font-bold">
              Send an Enquiry
            </h3>

            <form className="mt-6 space-y-4">
              <input
                placeholder="Your Name"
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#1596d4]"
              />

              <input
                placeholder="Mobile Number"
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#1596d4]"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#1596d4]"
              />

              <textarea
                rows={5}
                placeholder="Your Message"
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#1596d4]"
              />

              <button
                type="submit"
                className="w-full rounded-xl bg-[#4b00ff] px-5 py-3 font-bold text-white hover:bg-[#3800c9]"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </main>

      <AdvertisementCTA />

      <Footer />

      <FloatingActions />
    </div>
  );
}