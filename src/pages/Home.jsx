import Header from "../components/Header";
import Hero from "../components/Hero";
import AdvertisementCTA from "../components/AdvertisementCTA";
import Footer from "../components/Footer";
import FloatingActions from "../components/FloatingActions";
import ReviewCard from "../components/ReviewCard";

const reviews = [
  {
    author: "Suresh Singh",
    text: "The moving team was professional and helpful throughout the shifting process. The packing was handled carefully and the overall experience was smooth.",
  },
  {
    author: "Manoj Kumar",
    text: "Good service and responsive team. They helped us move our household items safely and delivered everything on time.",
  },
  {
    author: "Sunil Sharma",
    text: "The packing quality was excellent. The team was polite, organized and took responsibility for the complete relocation.",
  },
];

export default function Home() {
  return (
    <div>
      <Header />

      <Hero city="Bangalore" />

      {/* Intro */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <span className="font-bold text-[#1596d4]">
                Fatshe™ Business Directory
              </span>

              <h2 className="mt-3 text-3xl font-extrabold text-gray-900 sm:text-4xl">
                Find Reliable Packers & Movers Near You
              </h2>

              <p className="mt-5 leading-8 text-gray-600">
                Fatshe™ helps customers discover
                professional packers and movers across
                major Indian cities. Compare services,
                explore reviews and contact moving
                companies for your relocation requirements.
              </p>

              <p className="mt-4 leading-8 text-gray-600">
                Whether you are shifting your home,
                office, vehicle or commercial goods, our
                directory makes it easier to find suitable
                moving service providers.
              </p>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-[#1596d4] to-[#4b00ff] p-8 text-white">
              <h3 className="text-2xl font-extrabold">
                Moving Soon?
              </h3>

              <p className="mt-3 text-white/80">
                Tell us your moving requirements and
                connect with a suitable service provider.
              </p>

              <a
                href="#quote"
                className="mt-6 inline-block rounded-full bg-yellow-400 px-6 py-3 font-bold text-gray-900"
              >
                Request a Quote
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="font-bold text-[#1596d4]">
              Customer Feedback
            </span>

            <h2 className="mt-2 text-3xl font-extrabold text-gray-900">
              Recent Reviews
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {reviews.map((review) => (
              <ReviewCard
                key={review.author}
                author={review.author}
              >
                {review.text}
              </ReviewCard>
            ))}
          </div>
        </div>
      </section>

      <AdvertisementCTA />

      <Footer />

      <FloatingActions />
    </div>
  );
}