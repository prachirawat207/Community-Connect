import { Link } from 'react-router-dom'
 
function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
 
        <Link to="/" className="text-2xl font-bold text-teal-800">
          🌿 Community Connect
        </Link>
 
        <div className="hidden items-center gap-8 md:flex">
          <Link to="/" className="text-gray-700 hover:text-teal-700">
            Home
          </Link>
 
          <Link to="/events" className="text-gray-700 hover:text-teal-700">
            Explore Events
          </Link>
 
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
 