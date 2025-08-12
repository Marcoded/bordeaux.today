// app/page.tsx
"use client";

import { format, addDays, setHours, setMinutes, differenceInMinutes, isToday } from "date-fns";
import Image from "next/image";
import { useMemo, useState } from "react";

type Event = {
  title: string;
  date: Date;
  startTime: Date;
  endTime: Date;
  location: string;
  price: string;
  category: string;
  description: string;
  image: string;
  organizer: string;
  url: string;
};

const categoryColors: Record<string, string> = {
  Music: "bg-pink-400",
  Food: "bg-lime-300",
  Film: "bg-cyan-300",
  Art: "bg-orange-300",
};

export default function Page() {
  const now = new Date();
  const events: Event[] = useMemo(() => {
    return [
      {
        title: "Sunset Jazz by the River",
        date: addDays(now, 1),
        startTime: setMinutes(setHours(addDays(now, 1), 19), 30),
        endTime: setMinutes(setHours(addDays(now, 1), 22), 0),
        location: "Quai des Chartrons, Bordeaux",
        price: "€15",
        category: "Music",
        description: "Smooth jazz, local wine, and sunset vibes along the Garonne.",
        image: "https://images.unsplash.com/photo-1504805572947-34fad45aed93?q=80&w=800",
        organizer: "Bordeaux Jazz Collective",
        url: "#",
      },
      {
        title: "Street Food Fiesta",
        date: now, // happening today
        startTime: setMinutes(setHours(now, 12), 0),
        endTime: setMinutes(setHours(now, 20), 0),
        location: "Place de la Bourse, Bordeaux",
        price: "Free",
        category: "Food",
        description: "A vibrant mix of food trucks, world flavors, and live DJs.",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800",
        organizer: "Bordeaux Street Eats",
        url: "#",
      },
      {
        title: "Open-Air Cinema: Amélie",
        date: addDays(now, 3),
        startTime: setMinutes(setHours(addDays(now, 3), 21), 15),
        endTime: setMinutes(setHours(addDays(now, 3), 23), 30),
        location: "Parc Bordelais, Bordeaux",
        price: "€8",
        category: "Film",
        description: "Bring a blanket and enjoy this French classic under the stars.",
        image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=800",
        organizer: "Bordeaux Outdoor Cinema",
        url: "#",
      },
      {
        title: "Bordeaux Art Market",
        date: now, // happening today
        startTime: setMinutes(setHours(now, 10), 0),
        endTime: setMinutes(setHours(now, 18), 0),
        location: "Darwin Ecosystem, Bordeaux",
        price: "Free",
        category: "Art",
        description: "Local artists, painters, and designers showcase their work.",
        image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=800",
        organizer: "Darwin Art Hub",
        url: "#",
      },
      {
        title: "Wine & Cheese Night",
        date: addDays(now, 5),
        startTime: setMinutes(setHours(addDays(now, 5), 18), 0),
        endTime: setMinutes(setHours(addDays(now, 5), 21), 0),
        location: "Cité du Vin, Bordeaux",
        price: "€25",
        category: "Food",
        description: "Taste the region’s best wines paired with artisanal cheeses.",
        image: "https://images.unsplash.com/photo-1510626176961-4b57d4fbad03?q=80&w=800",
        organizer: "Bordeaux Wine Society",
        url: "#",
      },
    ];
  }, [now]);

  const [filter, setFilter] = useState<string | null>(null);

  const filteredEvents = filter
    ? events.filter((e) => e.category === filter)
    : events;

  const calcProgress = (start: Date, end: Date) => {
    if (!isToday(start)) return null;
    const total = differenceInMinutes(end, start);
    const elapsed = Math.max(0, Math.min(total, differenceInMinutes(now, start)));
    return Math.round((elapsed / total) * 100);
  };

  return (
    <main className="min-h-screen bg-white text-black">
      {/* Hero */}
      <section className="border-b-4 border-black py-8 px-4 text-center">
        <h1 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight">
          Bordeaux<span className="px-2 bg-black text-white">.Today</span>
        </h1>
        <p className="mt-2 text-lg font-medium">
          Live right now — bold, loud, and unmissable.
        </p>
      </section>

      {/* Category Filter */}
      <section className="max-w-6xl mx-auto px-4 py-4 border-b border-black flex gap-3 flex-wrap">
        {["All", ...Object.keys(categoryColors)].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat === "All" ? null : cat)}
            className={`px-3 py-1 border-2 border-black font-bold uppercase text-sm ${
              filter === cat || (cat === "All" && filter === null)
                ? "bg-black text-white"
                : "bg-white hover:bg-black hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </section>

      {/* Events Grid */}
      <section className="max-w-6xl mx-auto px-4 py-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filteredEvents.map((event, i) => {
          const progress = calcProgress(event.startTime, event.endTime);
          return (
            <div
              key={i}
              className={`border-4 border-black flex flex-col hover:brightness-90 transition-all ${categoryColors[event.category] || "bg-gray-200"}`}
            >
              <div className="relative h-72 w-full border-b-4 border-black">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  style={{ objectFit: "cover" }}
                />
                {progress !== null && (
                  <div className="absolute bottom-0 left-0 w-full bg-white border-t-2 border-black h-3">
                    <div
                      className="h-full bg-black"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                )}
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="flex justify-between items-center mb-2">
                  <span className="bg-black text-white px-2 py-1 text-sm font-bold uppercase">
                    {event.category}
                  </span>
                  <span className="text-sm font-semibold">
                    {format(event.date, "EEE, MMM d")}
                  </span>
                </div>
                <h2 className="text-2xl font-extrabold leading-tight mb-1">
                  {event.title}
                </h2>
                <p className="text-sm font-medium mb-3">{event.location}</p>
                <p className="text-sm mb-3">
                  {format(event.startTime, "h:mm a")} – {format(event.endTime, "h:mm a")}
                </p>
                <p className="text-sm mb-3">{event.description}</p>
                <p className="text-sm font-semibold">Price: {event.price}</p>
                <p className="text-xs text-gray-900 mt-auto">
                  Organised by {event.organizer}
                </p>
                <a
                  href={event.url}
                  className="mt-3 inline-block text-center bg-black text-white py-2 px-4 font-bold hover:bg-white hover:text-black border-2 border-black transition-colors"
                >
                  More Info
                </a>
              </div>
            </div>
          );
        })}
      </section>
    </main>
  );
}
