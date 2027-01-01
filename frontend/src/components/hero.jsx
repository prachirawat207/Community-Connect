
function Hero() {
  return (
    <section className="bg-emerald-50">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">

        <div>
          <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-teal-800">
            Together We Can Make A Difference
          </span>

          <h1 className="mt-7 text-4xl font-bold leading-tight text-slate-900 md:text-6xl">
            Make a Difference.
            <span className="text-teal-700">
              {" "}Connect with Your Community.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-gray-600">
            Discover meaningful volunteering opportunities,
            connect with organisations and help create a
            positive impact in your community.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#events"
              className="rounded-full bg-teal-700 px-7 py-4 font-semibold text-white hover:bg-teal-800"
            >
              Explore Events →
            </a>

            <a
              href="/about"
              className="rounded-full border border-teal-700 px-7 py-4 font-semibold text-teal-800 hover:bg-white"
            >
              Learn More
            </a>
          </div>

          <p className="mt-8 text-sm text-gray-500">
            Connect. Volunteer. Inspire Change.
          </p>
        </div>

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=1000"
            alt="People participating in community volunteering"
            className="h-[400px] w-full rounded-3xl object-cover shadow-xl md:h-[500px]"
          />

          <div className="absolute bottom-5 left-5 rounded-2xl bg-white p-5 shadow-lg">
            <p className="font-bold text-teal-800">
              Be the Change!
            </p>
            <p className="text-sm text-gray-600">
              Every small action matters.
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero
