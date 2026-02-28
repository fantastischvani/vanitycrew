
'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { EventCard } from '@/components/event-card';
import { EventHero } from '@/components/event-hero';
import { useEvents } from '@/hooks/useEvents';
import { Loader2 } from 'lucide-react';


export default function EventsPage() {
  const { events, loading, error } = useEvents();


  // Hardcoded 4 event cards (same as homepage)
  const staticEvents: import('@/components/event-card').Event[] = [
    {
      id: 'flashmob',
      title: 'Flashmob',
      date: 'Sunday, November 30, 2025',
      month: 'NOV',
      day: '30',
      location: 'IIIT Pune Campus',
      image: '/Flashmob/flashmob_cover.JPG',
      description: 'A surprise dance performance by Vanity Crew that took over the campus with high-energy choreography, bringing together students in an unforgettable flash mob experience.',
      status: 'past',
      gallery: [
        '/Flashmob/_DSC4316.JPG', '/Flashmob/_DSC4323.JPG', '/Flashmob/_DSC4862.JPG',
        '/Flashmob/_DSC4882.JPG', '/Flashmob/_DSC4893.JPG', '/Flashmob/_DSC4908.JPG',
        '/Flashmob/_THC5890.JPG', '/Flashmob/_THC5892.JPG', '/Flashmob/_THC5905.JPG',
        '/Flashmob/_THC5977.JPG', '/Flashmob/_THC6033.JPG', '/Flashmob/_THC6110.JPG',
        '/Flashmob/_THC6119.JPG', '/Flashmob/_THC6193.JPG', '/Flashmob/_THC6223.JPG',
        '/Flashmob/_THC6336.JPG', '/Flashmob/_THC6389.JPG', '/Flashmob/_THC6415.JPG',
      ],
    },
    {
      id: 'republic-day',
      title: 'Republic Day',
      date: 'Monday, January 26, 2026',
      month: 'JAN',
      day: '26',
      location: 'IIIT Pune Campus',
      image: '/Republicday/Republicday_cover.JPG',
      description: 'A special patriotic dance performance by Vanity Crew to celebrate Republic Day, honoring the spirit of India through graceful and powerful choreography.',
      status: 'past',
      gallery: [
        '/Republicday/_DSC5413.JPG', '/Republicday/_THC8412.JPG',
        '/Republicday/_THC8419.JPG', '/Republicday/_THC8422.JPG',
        '/Republicday/_THC8428.JPG',
      ],
    },
    {
      id: 'shiv-jayanti',
      title: 'Shiv Jayanti',
      date: 'Thursday, February 19, 2026',
      month: 'FEB',
      day: '19',
      location: 'IIIT Pune Campus',
      image: '/Shivjayanti/Shivjayanti_Cover.jpeg',
      description: 'A vibrant cultural dance performance by Vanity Crew celebrating the legacy of Chhatrapati Shivaji Maharaj on the occasion of Shiv Jayanti.',
      status: 'past',
      gallery: [
        '/Shivjayanti/WhatsApp Image 2026-02-25 at 8.56.12 PM.jpeg',
        '/Shivjayanti/_DSC8815.JPG', '/Shivjayanti/_DSC8818.JPG',
        '/Shivjayanti/_DSC8820.JPG', '/Shivjayanti/_DSC8824.JPG',
        '/Shivjayanti/_DSC8857.JPG', '/Shivjayanti/_DSC8863.JPG',
      ],
    },
    {
      id: 'induction',
      title: 'Induction',
      date: 'Saturday, September 6, 2025',
      month: 'SEP',
      day: '6',
      location: 'IIIT Pune Campus',
      image: '/Induction/Induction_Cover.JPG',
      description: 'The grand induction ceremony of Vanity Crew where new members are welcomed into the crew through auditions, workshops, and an introduction to the crew culture.',
      status: 'past',
      gallery: [
        '/Induction/DSC_4902.JPG', '/Induction/DSC_4926.JPG',
        '/Induction/DSC_4988.JPG', '/Induction/DSC_5327.JPG',
        '/Induction/_THC7187.JPG',
        '/Induction/_THC7979.JPG', '/Induction/_THC7990.JPG',
        '/Induction/_THC8014.JPG', '/Induction/_THC8051.JPG',
        '/Induction/_THC8078.JPG', '/Induction/_THC8114.JPG',
        '/Induction/_THC8128.JPG', '/Induction/_THC8186.JPG',
      ],
    },
  ];

  const featuredEvent = staticEvents[0];
  const gridEvents = staticEvents;

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">

        {/* Featured Event Section */}
        {featuredEvent && (
          <section className="relative">
            <EventHero event={featuredEvent} />
          </section>
        )}

        {/* All Events Grid */}
        <section className="container mx-auto px-4 md:px-6 py-16">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl md:text-4xl font-headline font-bold">All Events</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {gridEvents.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
