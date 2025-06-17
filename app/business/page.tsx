"use client"
import React from 'react';
import NavigationMenu from '@/components/NavigationMenu';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import PageMetadata from '@/components/PageMetaData';
import Image from 'next/image';


export default function Business() {
    return (
        <section>
            <NavigationMenu />
            <PageMetadata 
        title="Business - Edvenswa Enterprises Website"
        description="Edvenswa Enterprises"
        keywords="Edvenswa Enterprises Software solutions, artificial intelligence, machine learning, business transformation, Edvenswa, AI consulting, enterprise AI"
        ogUrl="/"
        canonicalUrl="/"
      />
      
            <div>
                
                <div className="text-center my-6 px-4">
                    <h2 className="inline-block uppercase tracking-wider text-gray-800 font-semibold bg-gray-200 px-4 py-2 text-lg md:text-xl">
                        BUSINESS
                    </h2>
                </div>
                <div className="w-full h-64 md:h-96 relative bg-gray-200">
        <Image 
          src="/Bussiness.jpg" 
          alt="Edvenswa Team in Office" 
          layout="fill" 
          objectFit="cover"
          priority
        />
      </div>
          <section className="relative z-10 py-16 md:py-24 px-2 md:px-0 bg-gradient-to-br from-teal-50 via-white to-blue-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-16 text-gray-800 animate-fade-in tracking-tight">Explore Our Business Verticals</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {/* Edvenswa Tech */}
            <a target='_blank' href="/tech" className="group bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-10 flex flex-col items-center text-center animate-fade-in hover:scale-105 hover:shadow-3xl transition-transform duration-300 border border-primary/10 relative overflow-hidden">
              {/* <div className="absolute top-0 right-0 m-4 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                <svg width="64" height="64" fill="none" viewBox="0 0 24 24"><path d="M9 2v2m6-2v2m-9 4h12m-1 14H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2z" stroke="#0e7490" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div> */}
              <div className="mb-6 z-10">
                <img src="/rpa-concept-with-blurry-hand-touching-screen-min-3-1024x683.jpg" alt="Tech Division" className="w-36 h-36 object-cover rounded-full shadow-lg border-4 border-primary/20 group-hover:border-primary/40 transition-all duration-300" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-primary z-10">Information Technology</h3>
              <p className="text-gray-700 text-base mb-2 z-10">Innovate with our Tech Division. We deliver transformative solutions and products, from AI to robust cloud infrastructure, empowering businesses and individuals to thrive in a digital world.</p>
              <span className="mt-4 inline-block text-primary font-semibold group-hover:underline z-10">Explore Information Technology &rarr;</span>
            </a>
            {/* Edvenswa EPC */}
            <a target='_blank' href="/epc" className="group bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-10 flex flex-col items-center text-center animate-fade-in hover:scale-105 hover:shadow-3xl transition-transform duration-300 border border-green-400/10 relative overflow-hidden" style={{ animationDelay: '0.1s' }}>
              {/* <div className="absolute top-0 right-0 m-4 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                <svg width="64" height="64" fill="none" viewBox="0 0 24 24"><path d="M3 21v-4a2 2 0 0 1 2-2h3v-3a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v3h3a2 2 0 0 1 2 2v4" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div> */}
              <div className="mb-6 z-10">
                <img src="/istockphoto-170961882-612x612-1.jpg" alt="EPC Division" className="w-36 h-36 object-cover rounded-full shadow-lg border-4 border-green-400/20 group-hover:border-green-400/40 transition-all duration-300" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-green-700 z-10">EPC </h3>
              <p className="text-gray-700 text-base mb-2 z-10">Experience our EPC. We deliver affordable, high-quality homes and real estate solutions in India, focusing on integrity, innovation, and efficiency for Tier-2 and Tier-3 cities.</p>
              <span className="mt-4 inline-block text-green-700 font-semibold group-hover:underline z-10">Explore EPC &rarr;</span>
            </a>
            {/* Healthcare */}
            <a  target='_blank' href="/healthcare" className="group bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-10 flex flex-col items-center text-center animate-fade-in hover:scale-105 hover:shadow-3xl transition-transform duration-300 border border-blue-400/10 relative overflow-hidden" style={{ animationDelay: '0.2s' }}>
              {/* <div className="absolute top-0 right-0 m-4 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                <svg width="64" height="64" fill="none" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 4v8m0 4h.01" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div> */}
              <div className="mb-6 z-10">
                <img src="/20160813043340-Healthcare-1024x683.webp" alt="Healthcare Division" className="w-36 h-36 object-cover rounded-full shadow-lg border-4 border-blue-400/20 group-hover:border-blue-400/40 transition-all duration-300" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-blue-700 z-10">Holistic Healthcare</h3>
              <p className="text-gray-700 text-base mb-2 z-10">Discover our Healthcare Division. We blend Ayurveda&apos;s traditional wisdom with modern technology, focusing on holistic, patient-centric care and integrating Ayurveda into mainstream healthcare.</p>
              <span className="mt-4 inline-block text-blue-700 font-semibold group-hover:underline z-10">Explore Holistic Healthcare &rarr;</span>
            </a>
          </div>
        </div>
      </section>
                <div className="px-4">
                    <ContactForm />
                </div>
                <Footer />
            </div>
            
        </section>
    );
}