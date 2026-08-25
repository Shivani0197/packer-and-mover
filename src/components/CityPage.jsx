import Header from "../components/Header";
import Hero from "../components/Hero";
import AdvertisementCTA from "../components/AdvertisementCTA";
import Footer from "../components/Footer";
import FloatingActions from "../components/FloatingActions";

const cityData = {
  Bangalore: {
    title:
      "Packers and Movers in Bangalore Surprise!!! Cost Book Now",
    intro:
      "Finding reliable Packers and Movers in Bangalore can make your relocation easier, safer and more affordable.",
  },

  Delhi: {
    title:
      "Best Packers and Movers in Delhi NCR",
    intro:
      "Find experienced and reliable packers and movers for local and intercity relocation services in Delhi NCR.",
  },

  Mumbai: {
    title:
      "Fatshe™ Packers and Movers in Mumbai Business Directory",
    intro:
      "Discover professional packing and moving companies in Mumbai for residential and commercial relocation.",
  },
};

export default function CityPage({ city }) {
  const data = cityData[city];

  return (
    <div>
      <Header />

      <Hero city={city} />

      <main>
        {/* Breadcrumb */}
        <div className="border-b bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 py-4 text-sm text-gray-500 sm:px-6 lg:px-8">
            Home / Packers & Movers / {city}
          </div>
        </div>

        {/* Main Content */}
        <article className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            {data.title}
          </h1>

          <p className="mt-5 leading-8 text-gray-600">
            {data.intro}
          </p>

          <p className="mt-4 leading-8 text-gray-600">
            Moving home or office requires careful
            planning, professional packing and reliable
            transportation. A professional moving company
            can help reduce the stress associated with
            relocation.
          </p>

          <h2 className="mt-12 text-2xl font-extrabold text-gray-900">
            Why Choose Professional Packers and Movers?
          </h2>

          <p className="mt-4 leading-8 text-gray-600">
            Professional packers and movers provide
            packing, loading, transportation, unloading and
            unpacking services. Experienced teams use
            suitable packing materials and transportation
            methods to protect household and commercial
            items.
          </p>

          <div className="my-10 grid gap-5 sm:grid-cols-2">
            {[
              "Household Shifting",
              "Office Relocation",
              "Vehicle Transportation",
              "Local Moving",
              "Intercity Moving",
              "Commercial Relocation",
            ].map((item) => (
              <div
                key={item}
                className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
              >
                <h3 className="font-bold text-gray-900">
                  {item}
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Professional support for safe and
                  efficient relocation.
                </p>
              </div>
            ))}
          </div>

          <h2 className="mt-12 text-2xl font-extrabold text-gray-900">
            Check Packers and Movers Reviews
          </h2>

          <p className="mt-4 leading-8 text-gray-600">
            Before selecting a moving company, compare
            reviews, services, pricing and customer
            experiences. This can help you make a more
            informed decision for your relocation.
          </p>

          <p className="mt-4 leading-8 text-gray-600">
            It is also recommended to ask for a detailed
            quotation covering packing materials,
            transportation, loading, unloading and any
            additional services.
          </p>

          <h2 className="mt-12 text-2xl font-extrabold text-gray-900">
            Safe and Secure Packing & Moving Services
          </h2>

          <p className="mt-4 leading-8 text-gray-600">
            Professional movers use appropriate packing
            materials and handling techniques to minimize
            the risk of damage during transportation.
          </p>
        </article>
      </main>

      <AdvertisementCTA />

      <Footer />

      <FloatingActions />
    </div>
  );
}