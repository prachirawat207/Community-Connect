
function EventCard({ event }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl">

      <img
        src={event.image}
        alt={event.title}
        className="h-52 w-full object-cover"
      />

      <div className="p-6">

        <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-teal-800">
          {event.category}
        </span>

        <h3 className="mt-4 text-xl font-bold text-gray-900">
          {event.title}
        </h3>

        <p className="mt-3 text-sm text-gray-600">
          {event.description}
        </p>

        <div className="mt-5 space-y-2 text-sm text-gray-600">
          <p>📅 {event.date}</p>
          <p>📍 {event.location}</p>
        </div>

        <button className="mt-6 w-full rounded-xl bg-teal-700 py-3 font-semibold text-white hover:bg-teal-800">
          View Details
        </button>

      </div>
    </div>
  )
}

export default EventCard
