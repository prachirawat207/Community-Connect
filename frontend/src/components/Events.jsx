
import EventCard from './EventCard'

const events = [
  {
    id: 1,
    title: 'Tree Plantation Drive',
    category: 'Environment',
    description: 'Join our community to promote a greener and healthier environment.',
    date: '15 January 2027',
    location: 'Agra',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800'
  },
  {
    id: 2,
    title: 'Education for Everyone',
    category: 'Education',
    description: 'Help children learn and build a brighter future through education.',
    date: '18 January 2027',
    location: 'Agra',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800'
  },
  {
    id: 3,
    title: 'Community Food Drive',
    category: 'Social Work',
    description: 'Support food distribution and help people in need.',
    date: '22 January 2027',
    location: 'Agra',
    image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800'
  }
]

function Events() {
  return (
    <section id="events" className="bg-gray-50 px-6 py-20">

      <div className="mx-auto max-w-7xl">

        <div className="mb-12 text-center">
          <p className="font-semibold text-teal-700">
            MAKE AN IMPACT
          </p>

          <h2 className="mt-3 text-4xl font-bold text-gray-900">
            Explore Volunteer Events
          </h2>

          <p className="mt-4 text-gray-600">
            Find opportunities and become a part of positive change.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}

        </div>

      </div>

    </section>
  )
}

export default Events
