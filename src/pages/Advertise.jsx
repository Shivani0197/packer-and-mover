import Header from "../components/Header";
import AdvertisementCTA from "../components/AdvertisementCTA";
import Footer from "../components/Footer";
import FloatingActions from "../components/FloatingActions";

export default function Advertise() {
  return (
    <div>
      <Header />

      <section className="bg-gradient-to-br from-[#4300ff] to-[#5b00ff] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="font-semibold text-yellow-300">
            Fatshe™ Business Directory
          </span>

          <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">
            Advertise Your Business
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-white/80">
            Increase your online visibility and connect
            with customers searching for services.
          </p>
        </div>
      </section>

      <main>
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2">
              <div>
                <h2 className="text-3xl font-extrabold text-gray-900">
                  Grow Your Business With Fatshe™
                </h2>

                <p className="mt-5 leading-8 text-gray-600">
                  Fatshe™ Business Directory is designed to
                  help businesses increase their visibility
                  online and reach potential customers.
                </p>

                <p className="mt-4 leading-8 text-gray-600">
                  Our directory allows businesses to
                  showcase their services and make it easier
                  for customers to find and contact them.
                </p>

                <p className="mt-4 leading-8 text-gray-600">
                  Listing your business can help improve
                  online exposure and create additional
                  opportunities for customer enquiries.
                </p>
              </div>

              <div className="rounded-3xl bg-gray-100 p-8">
                <h3 className="text-2xl font-bold">
                  Why Advertise?
                </h3>

                <div className="mt-6 space-y-4">
                  {[
                    "Increase online visibility",
                    "Reach potential customers",
                    "Promote your services",
                    "Generate business enquiries",
                    "Build online presence",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm"
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-green-100 text-green-600">
                        ✓
                      </span>

                      <span className="font-medium">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <AdvertisementCTA />

      <Footer />

      <FloatingActions />
    </div>
  );
}