
function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        <a href="/" className="text-2xl font-bold text-teal-800">
          🌿 Community Connect
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <a href="/" className="text-gray-700 hover:text-teal-700">
            Home
          </a>

          <a href="#events" className="text-gray-700 hover:text-teal-700">
            Explore Events
          </a>

          <a href="/about" className="text-gray-700 hover:text-teal-700">
            About Us
          </a>

          <a href="/login" className="text-gray-700 hover:text-teal-700">
            Login
          </a>

          <a
            href="/login"
            className="rounded-full bg-teal-700 px-6 py-3 font-semibold text-white hover:bg-teal-800"
          >
            Join as Volunteer
          </a>
        </div>

      </div>
    </nav>
  )
}

export default Navbar
