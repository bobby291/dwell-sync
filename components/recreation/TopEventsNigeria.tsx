
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Star,
  CalendarDays,
  Clock,
  Ticket,
  ArrowRight,
  Music2,
  PartyPopper,
  Film,
  Mic2,
  CheckCircle2,
  XCircle,
} from "lucide-react";

type Event = {
  id: string;
  name: string;
  city: "Abuja" | "Lagos";
  location: string;
  venue: string;
  image: string;
  category: string;
  date: string;
  time: string;
  price: number;
  isFree: boolean;
  ticketsAvailable: boolean;
  featured?: boolean;
  description: string;
  icon: "music" | "party" | "movie" | "show";
};

const events: Event[] = [
  {
    id: "ay-live-abuja",
    name: "AY Live in Abuja",
    city: "Abuja",
    location: "Central Business District",
    venue: "ThisDay Dome",
    image:
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1000&q=85",
    category: "Comedy & Live Shows",
    date: "November 29, 2026",
    time: "6:00 PM",
    price: 5000,
    isFree: false,
    ticketsAvailable: true,
    featured: true,
    description:
      "An exciting night of comedy, entertainment and live performances.",
    icon: "show",
  },
  {
    id: "wizkid-live-abuja",
    name: "Wizkid Live Out Loud",
    city: "Abuja",
    location: "Eagle Square",
    venue: "Eagle Square",
    image:
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1000&q=85",
    category: "Concert",
    date: "December 13, 2026",
    time: "5:00 PM",
    price: 30000,
    isFree: false,
    ticketsAvailable: true,
    featured: true,
    description:
      "A major live music experience featuring Wizkid.",
    icon: "music",
  },
  {
    id: "gtco-fashion-lagos",
    name: "GTCO Fashion Weekend",
    city: "Lagos",
    location: "Victoria Island",
    venue: "Water Corporation Drive, Oniru",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=85",
    category: "Lifestyle & Fashion",
    date: "November 7, 2026",
    time: "10:00 AM",
    price: 0,
    isFree: true,
    ticketsAvailable: true,
    description:
      "Explore fashion, creativity, designers and lifestyle experiences.",
    icon: "party",
  },
  {
    id: "detty-december-lagos",
    name: "Detty December Fest",
    city: "Lagos",
    location: "Lagos Island",
    venue: "Detty December Village",
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1000&q=85",
    category: "Music & Festival",
    date: "December 18, 2026",
    time: "6:00 PM",
    price: 50000,
    isFree: false,
    ticketsAvailable: true,
    featured: true,
    description:
      "Kick off Detty December with a major live music festival.",
    icon: "music",
  },
];

const formatNaira = (price: number) =>
  `₦${new Intl.NumberFormat("en-NG").format(price)}`;

function EventIcon({ type }: { type: Event["icon"] }) {
  switch (type) {
    case "music":
      return <Music2 size={14} />;
    case "party":
      return <PartyPopper size={14} />;
    case "movie":
      return <Film size={14} />;
    default:
      return <Mic2 size={14} />;
  }
}

export default function TopEventsNigeria() {
  return (
    <section className="bg-slate-50 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">

        {/* SECTION HEADING */}
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
              Discover the experience
            </p>

            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Top events in Nigeria
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
              From live concerts and celebrity performances to
              club parties, movie nights and unforgettable shows.
              Find your next experience in Abuja and Lagos.
            </p>
          </div>

          <Link
            href="/recreation/events"
            className="flex shrink-0 items-center gap-1 text-sm font-semibold text-blue-700 hover:text-blue-900"
          >
            View all
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* CITY FILTER LINKS */}
        <div className="mb-6 flex flex-wrap gap-2">
          <Link
            href="/recreation/events"
            className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
          >
            All events
          </Link>

          <Link
            href="/recreation/events?city=abuja"
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-300 hover:text-blue-700"
          >
            Abuja
          </Link>

          <Link
            href="/recreation/events?city=lagos"
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-300 hover:text-blue-700"
          >
            Lagos
          </Link>
        </div>

        {/* EVENT CATEGORY LINKS */}
        <div className="mb-6 flex flex-wrap gap-2">
          {[
            "All",
            "Concerts",
            "Parties",
            "Comedy Shows",
            "Movie Nights",
            "Festivals",
          ].map((category) => (
            <Link
              key={category}
              href={
                category === "All"
                  ? "/recreation/events"
                  : `/recreation/events?category=${encodeURIComponent(category.toLowerCase())}`
              }
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 transition hover:border-blue-300 hover:text-blue-700"
            >
              {category}
            </Link>
          ))}
        </div>

        {/* EVENT CARDS */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {events.map((event) => (
            <article
              key={event.id}
              className="group min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* EVENT IMAGE */}
              <div className="relative overflow-hidden">
                <Image
                  src={event.image}
                  alt={event.name}
                  width={700}
                  height={480}
                  className="h-48 w-full object-cover transition duration-500 group-hover:scale-105"
                />

                {/* FEATURED BADGE */}
                {event.featured && (
                  <span className="absolute left-3 top-3 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-slate-950 shadow">
                    Featured Event
                  </span>
                )}

                {/* CITY BADGE */}
                <span className="absolute bottom-3 left-3 rounded-lg bg-slate-950/75 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                  {event.city}
                </span>

                {/* CATEGORY ICON */}
                <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 shadow">
                  <EventIcon type={event.icon} />
                  {event.category}
                </span>
              </div>

              {/* EVENT DETAILS */}
              <div className="p-4">
                <h3 className="line-clamp-1 font-bold text-slate-900">
                  {event.name}
                </h3>

                <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-slate-500">
                  {event.description}
                </p>

                {/* VENUE */}
                <p className="mt-3 flex items-start gap-2 text-sm text-slate-600">
                  <MapPin
                    size={16}
                    className="mt-0.5 shrink-0 text-blue-600"
                  />
                  <span>
                    {event.venue}, {event.location}
                  </span>
                </p>

                {/* DATE */}
                <p className="mt-3 flex items-center gap-2 text-sm text-slate-600">
                  <CalendarDays
                    size={16}
                    className="text-blue-600"
                  />
                  {event.date}
                </p>

                {/* TIME */}
                <p className="mt-2 flex items-center gap-2 text-sm text-slate-600">
                  <Clock
                    size={16}
                    className="text-blue-600"
                  />
                  {event.time}
                </p>

                {/* TICKET AVAILABILITY */}
                <div
                  className={`mt-4 flex items-center gap-2 rounded-xl px-3 py-2.5 ${
                    event.ticketsAvailable
                      ? "bg-emerald-50"
                      : "bg-red-50"
                  }`}
                >
                  {event.ticketsAvailable ? (
                    <CheckCircle2
                      size={16}
                      className="text-emerald-700"
                    />
                  ) : (
                    <XCircle
                      size={16}
                      className="text-red-600"
                    />
                  )}

                  <span
                    className={`text-sm font-semibold ${
                      event.ticketsAvailable
                        ? "text-emerald-800"
                        : "text-red-700"
                    }`}
                  >
                    {event.ticketsAvailable
                      ? "Tickets available"
                      : "Sold out"}
                  </span>
                </div>

                {/* PRICE */}
                <div className="mt-4">
                  <p className="text-xs text-slate-400">
                    {event.isFree ? "Entry fee" : "Tickets from"}
                  </p>

                  <span className="text-xl font-extrabold text-slate-900">
                    {event.isFree
                      ? "FREE"
                      : formatNaira(event.price)}
                  </span>
                </div>

                {/* BOOKING ACTION */}
                <Link
                  href={`/recreation/events/${event.id}`}
                  aria-disabled={!event.ticketsAvailable}
                  className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-white transition ${
                    event.ticketsAvailable
                      ? "bg-blue-600 hover:bg-blue-700"
                      : "pointer-events-none cursor-not-allowed bg-slate-300"
                  }`}
                >
                  {event.ticketsAvailable
                    ? "Let it Out"
                    : "Sold Out"}

                  <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* FOOTER */}
        <div className="mt-7 flex flex-col items-center justify-between gap-3 rounded-2xl bg-[#0D1B2A] p-5 text-center sm:flex-row sm:text-left">
          <div>
            <h3 className="text-lg font-bold text-white">
              Life happens outside. Go experience it.
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              Discover events, connect with people and make memories.
            </p>
          </div>

          <Link
            href="/recreation/events"
            className="flex shrink-0 items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-amber-300"
          >
            Explore Events
            <ArrowRight size={16} />
          </Link>
        </div>

        <p className="mt-5 text-xs leading-5 text-slate-400">
          Event dates, venues, prices and ticket availability are
          illustrative listing data based on published event
          information. Confirm current ticket inventory with event
          organisers before booking.
        </p>
      </div>
    </section>
  );
}
