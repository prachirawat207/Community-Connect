import { Link } from 'react-router-dom'
 
function Hero() {
  const stats = [
    { value: "500+", label: "Volunteers" },
    { value: "50+", label: "Events" },
    { value: "20", label: "NGO Partners" },
  ];
 
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-teal-100">
      {/* soft decorative blobs */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-emerald-200/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-teal-300/40 blur-3xl" />
 
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-teal-800 ring-1 ring-emerald-200">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            Together We Can Make A Difference
          </span>
 
          <h1 className="mt-7 text-4xl font-extrabold leading-tight text-slate-900 md:text-6xl">
            Make a Difference.
            <span className="bg-gradient-to-r from-teal-700 to-emerald-500 bg-clip-text text-transparent">
              {" "}Connect with Your Community.
            </span>
          </h1>
 
          <p className="mt-6 max-w-lg text-lg leading-8 text-gray-600">
            Discover meaningful volunteering opportunities, connect with
            organisations and help create a positive impact in your community.
          </p>
 
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/events"
              className="rounded-full bg-teal-700 px-7 py-4 font-semibold text-white shadow-lg shadow-teal-700/30 transition hover:-translate-y-1 hover:bg-teal-800 hover:shadow-xl"
            >
              Explore Events →
            </Link>
            <a
              href="/about"
              className="rounded-full border border-teal-700 px-7 py-4 font-semibold text-teal-800 transition hover:-translate-y-1 hover:bg-white hover:shadow-md"
            >
              Learn More
            </a>
          </div>
 
          {/* stats strip: placeholder numbers, replace with real ones later */}
          <div className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-teal-200 pt-6">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-2xl font-bold text-teal-800">{s.value}</p>
                <p className="text-sm text-gray-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
 
        <div className="relative">
          <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-teal-400/40 to-emerald-200/40 blur-xl" />
          <img
            src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=1000"
            alt="People participating in community volunteering"
            className="relative h-[400px] w-full rounded-3xl object-cover shadow-2xl md:h-[500px]"
          />
 
          <div className="absolute bottom-5 left-5 flex animate-bounce items-center gap-3 rounded-2xl bg-white/95 p-4 shadow-xl backdrop-blur [animation-duration:3s]">
            <span className="text-2xl">💚</span>
            <div>
              <p className="font-bold text-teal-800">Be the Change!</p>
              <p className="text-sm text-gray-600">Every small action matters.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
 
export default Hero;
 