"use client";
import PageMetadata from '@/components/PageMetaData';
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import NavigationMenu from '@/components/NavigationMenu';
import Footer from '@/components/Footer';

interface Event {
  id: string;
  event_title: string;
  event_description: string;
  event_image: string;
  event_location: string;
  event_category: string;
  created_at: string;
}

const EventsPage = () => {
  const router = useRouter();
  const [events, setEvents] = useState<Event[]>([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch("/api/events");
        const data = await response.json();
        if (Array.isArray(data)) {
          setEvents(data);
        } else {
          setEvents([]);
        }
      } catch (error) {
        setEvents([]);
      }
    };
    fetchEvents();
  }, []);

 


  return (
    <>
      <NavigationMenu />
      <PageMetadata 
        title="Events - Seekvens"
        description="Discover and join our latest events."
        keywords="events, Seekvens, meetups, workshops, conferences"
        ogUrl="/events"
        canonicalUrl="/events"
      />
      <div className="min-h-screen">
        <section className="py-16 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="inline-block px-4 py-1 bg-[#019c9d]/10 text-[#019c9d] rounded-full text-sm font-medium mb-4"
              >
                Upcoming Events
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="text-3xl md:text-5xl font-display font-bold mb-6"
              >
                Join Our Events
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="max-w-3xl mx-auto text-foreground/70 text-lg"
              >
                Discover, learn, and connect at our latest events.
              </motion.p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {events.length === 0 ? (
                <div className="col-span-full text-center text-gray-500 py-12">
                  No events found.
                </div>
              ) : (
                events.map((event, index) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-white dark:bg-black/20 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
                  >
                    <div
                      onClick={() => router.push(`/events/${event.id}`)}
                      className="cursor-pointer"
                    >
                      <div
                        className="h-48 bg-gray-200 relative"
                        style={{
                          backgroundImage: `url(${event.event_image})`,
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                        }}
                      >
                        <span className="absolute top-4 left-4 bg-[#019c9d] text-white text-xs font-medium px-3 py-1 rounded-full">
                          {event.event_category}
                        </span>
                      </div>
                      <div className="p-6">
                        <div className="flex items-center text-sm text-foreground/60 mb-3 space-x-4">
                        
                          <span className="flex items-center">
                            <MapPin size={14} className="mr-1" />
                            {event.event_location}
                          </span>
    
                        </div>
                        <h3 className="text-xl font-display font-semibold mb-3">
                          {event.event_title}
                        </h3>
                        <p className="text-foreground/70 mb-4">
                          {event.event_description.length > 100
                            ? event.event_description.substring(0, 100) + "..."
                            : event.event_description}
                        </p>
                        <div className="flex justify-end">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-[#019c9d] hover:text-[#019c9d]/80 p-0 h-auto"
                            onClick={e => {
                              e.stopPropagation();
                              router.push(`/events/${event.id}`);
                            }}
                          >
                            View Details <ArrowRight size={16} className="ml-1" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </div>
        </section>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 bg-teal-500 text-white p-3 rounded-full shadow-lg hover:bg-teal-600"
          aria-label="Back to top"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
        <Footer />
      </div>
    </>
  );
};

export default EventsPage;
