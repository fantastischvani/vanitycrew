
"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
// Contact form removed — using a simple contact info block instead
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowRight, Calendar, Users, Award, Briefcase, Lightbulb, Bot, User, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useEvents } from '@/hooks/useEvents'; // ADDED HOOK
import { useAbout } from '@/hooks/useAbout';
import { useTeam } from '@/hooks/useTeam';
import { useFAQs } from '@/hooks/useFAQs';
import { EventCard } from '@/components/event-card';




const Section = ({ id, className, children }: { id?: string, className?: string, children: React.ReactNode }) => (
  <section id={id} className={`py-12 md:py-20 lg:py-24 ${className}`}>
    <div className="container mx-auto px-4 md:px-6">
      {children}
    </div>
  </section>
);

const TeamMemberImage = ({ imageUrl, name }: { imageUrl: string, name: string }) => {
  const [src, setSrc] = useState(imageUrl);

  return (
    <div className="w-full h-full aspect-square bg-white relative">
      <Image
        src={src}
        alt={name}
        fill
        className="object-cover transition-transform duration-300 group-hover:scale-105"
        onError={() => {
          // Fallback strategy if needed, but for now just let it fail gracefully or show placeholder
          // If it's a local path like /team/1.png, we might want to try other extensions?
          // But the database has the full path.
          // Let's just keep simple for now or use a placeholder.
          setSrc('/placeholder-user.jpg'); // Pending: Make sure this exists or use a generic one
        }}
      />
    </div>
  );
};

const SectionTitle = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <h2 className={cn("text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl text-center", className)}>
    {children}
  </h2>
);

import { TeamMember } from '@/hooks/useTeam';

const TeamCategory = ({ title, members }: { title: string, members: TeamMember[] }) => (
  <div className="mb-12">
    <h3 className="text-2xl font-headline font-bold tracking-tighter sm:text-3xl text-center mb-8">{title}</h3>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8 justify-center">
      {members.map((member) => (
        <div key={member.id} className="group relative overflow-hidden rounded-lg shadow-lg transition-transform duration-300 ease-in-out hover:-translate-y-2 flex flex-col items-center justify-center">
          <TeamMemberImage imageUrl={member.image_url} name={member.name} />
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 p-4 text-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <div className="translate-y-4 transition-transform duration-300 group-hover:translate-y-0">
              <h3 className="font-headline text-xl font-bold text-white">{member.name}</h3>
              <p className="text-sm text-primary mb-2">{member.role}</p>
              <p className="text-xs text-white/80 line-clamp-4">{member.bio}</p>
            </div>
          </div>
          <div className="absolute inset-0 flex flex-col items-center justify-end bg-gradient-to-t from-black/80 to-transparent p-4 text-center transition-opacity duration-300 group-hover:opacity-0">
            <h3 className="font-headline text-lg font-bold text-white">{member.name}</h3>
            <p className="text-sm text-primary">{member.role}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);


import { LoadingScreen } from '@/components/loading-screen';

export default function Home() {
  const teamCategories = ['Faculty Advisor', 'Office Bearer', 'Vertical Head', 'Member'];

  // Replaced Rive animation with static Vanity Crew logo to remove ACM SIGCHI animation

  // Fetch events using hook
  const { events, loading: eventsLoading, error } = useEvents();
  const { aboutData, loading: aboutLoading } = useAbout();
  const { team, loading: teamLoading } = useTeam();
  const { faqs, loading: faqsLoading } = useFAQs();

  // Aggregate loading state
  const isLoading = eventsLoading || aboutLoading || teamLoading || faqsLoading;

  const heroRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = heroRef.current ?? document.getElementById('hero-logo');
    if (!el) return;
    const d1 = `${(8 + Math.random() * 6).toFixed(2)}s`;
    const d2 = `${(10 + Math.random() * 8).toFixed(2)}s`;
    (el as HTMLElement).style.setProperty('--float-duration', d1);
    (el as HTMLElement).style.setProperty('--float-duration-alt', d2);
  }, []);

  // If loading and no data cached (handled by hooks), show loader
  // Hook logic: if cache exists, loading is false. So isLoading is true ONLY if fresh fetch is needed.

  if (isLoading) {
    return <LoadingScreen />;
  }

  // Hardcoded 4 event cards for Recent Events section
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

  const upcomingEvents = staticEvents.filter(e => e.status === 'upcoming' || e.status === 'ongoing');
  const eventsToShow = staticEvents;

  // Ensure About content displays Vanity Crew description if DB still has ACM copy
  const vanityAboutText = `Vanity Crew is the official dance crew of IIIT Pune. We welcome dancers of all levels and styles such as contemporary, hip-hop, and fusion. We rehearse regularly, run workshops and mentorship programs for newcomers, and choreograph performances across campus. The crew is known for lively flash mobs, cultural-fest showcases, and representing IIIT Pune at intercollegiate events and competitions. Our mission is to build community, creativity, and confidence through dance.`;

  const aboutDisplay = (() => {
    if (!aboutData || !aboutData.content) return vanityAboutText;
    const acmPattern = /\bACM\b|computing society|educational and scientific/i;
    if (acmPattern.test(aboutData.content)) return vanityAboutText;
    return aboutData.content;
  })();

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">

        {/* Hero Section */}
        <Section className="!py-20 md:!py-32 lg:!py-40">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16 items-center">
            <div className="flex flex-col justify-center space-y-4 text-center lg:text-left animate-fade-in-down">
              <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl text-center lg:text-left">
                <span className="block">Welcome to</span>
                <span className="block text-primary">Vanity Crew</span>
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl mx-auto lg:mx-0">
                Vanity Crew is the official dance crew of IIIT Pune. We choreograph and perform a variety of dance styles, bring the campus together through performances, and mentor new dancers.
              </p>
              <div className="flex flex-col sm:flex-row gap-2 justify-center lg:justify-start">
                <Button asChild size="lg">
                  <Link href="#events">Explore Events</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="#crew">Meet the Crew</Link>
                </Button>
              </div>
            </div>
            <div className="w-full h-[100px] md:h-[200px] lg:h-[400px] flex items-center justify-center">
              <div id="hero-logo" ref={heroRef} className="logo-orbit">
                <div className="layerA">
                  <div className="layerB">
                    <Image src="/VC_logo.png" alt="Vanity Crew" width={600} height={400} className="object-contain logo-img floating-logo glow-logo" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* About Section */}
        <Section id="about" className="bg-card">
          <SectionTitle className="mb-12">About Us</SectionTitle>
          <div className="max-w-3xl mx-auto text-center text-muted-foreground md:text-lg whitespace-pre-wrap">
            {aboutDisplay}
          </div>
        </Section>




        {/* Events Section */}
        <Section id="events">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-4">
            <SectionTitle className="mb-0 text-center md:text-left">
              {upcomingEvents.length > 0 ? 'Upcoming & Ongoing Events' : 'Recent Events'}
            </SectionTitle>
            <Button asChild variant="outline" className="w-full md:w-auto">
              <Link href="/events">Show All <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>

          {eventsLoading ? (
            <div className="flex justify-center p-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {eventsToShow.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
              {eventsToShow.length === 0 && (
                <div className="col-span-full text-center text-muted-foreground p-8">
                  No events found.
                </div>
              )}
            </div>
          )}
        </Section>

        {/* Membership section removed per request */}

        {/* Crew Section */}
        <Section id="crew">
          <SectionTitle className="mb-12">Our Crew</SectionTitle>
          {teamLoading ? (
            <div className="flex justify-center">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : (
            <>
              {/* Club Head (center) and Co-heads */}
              <div className="flex flex-col items-center mb-8">
                <div className="flex flex-col items-center">
                  <div className="w-56 h-56 rounded-md overflow-hidden bg-white mb-4 shadow-lg">
                    <TeamMemberImage
                      imageUrl={'/Head.jpeg'}
                      name={'Avani Yadav'}
                    />
                  </div>
                  <h3 className="text-2xl font-headline font-bold text-white">Avani Yadav</h3>
                  <p className="text-primary">Head</p>
                </div>

                <div className="flex gap-8 justify-center mt-6">
                  <div className="flex flex-col items-center">
                    <div className="w-56 h-56 rounded-md overflow-hidden bg-white mb-3 shadow-md">
                      <TeamMemberImage
                        imageUrl={'/Cohead_Arushi.jpeg'}
                        name={'Arushi Ramesh'}
                      />
                    </div>
                    <p className="font-semibold text-white">Arushi Ramesh</p>
                    <p className="text-sm text-primary">Co-head</p>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="w-56 h-56 rounded-md overflow-hidden bg-white mb-3 shadow-md">
                      <TeamMemberImage
                        imageUrl={'/Cohead_Aaryan.jpeg'}
                        name={'Aaryan Singh'}
                      />
                    </div>
                    <p className="font-semibold text-white">Aaryan Singh</p>
                    <p className="text-sm text-primary">Co-head</p>
                  </div>
                </div>
              </div>

              {/* The Crew - photo boxes */}
              <div className="flex justify-center">
                <div className="w-full max-w-3xl rounded-md overflow-hidden bg-muted-foreground">
                  {/* Use a dedicated group photo if available on the first team entry as `group_photo_url`, otherwise fallback to `/group-photo.jpg` */}
                  <Image
                    src={'/TheCrew.jpeg'}
                    alt="Vanity Crew group photo"
                    width={1200}
                    height={800}
                    className="object-cover w-full h-auto"
                  />
                </div>
              </div>

              <div className="mb-6 text-center">
                <h4 className="text-xl font-semibold">The Crew</h4>
              </div>
            </>
          )}
        </Section>

        {/* Contact Section */}
        <Section id="contact" className="bg-card">
          <SectionTitle className="mb-12">Contact Us</SectionTitle>
          <div className="max-w-2xl mx-auto">
            <p className="text-center text-muted-foreground mb-6">
              For inquiries or collaborations, reach out to us:
            </p>
            <div className="flex flex-col items-center gap-2 text-center">
              <a href="mailto:vanitycrew@iiitp.ac.in" className="text-muted-foreground hover:text-primary transition-colors">
                vanitycrew@iiitp.ac.in
              </a>
              <a href="https://www.instagram.com/vanity_crew_iiitp" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary">
                @vanity_crew_iiitp
              </a>
            </div>
          </div>
        </Section>

      </main>
      <Footer />
    </div>
  );
}
