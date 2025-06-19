"use client"
import React from 'react';
import NavigationMenu from '@/components/NavigationMenu';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import PageMetadata from '@/components/PageMetaData';
import Image from 'next/image';
import {Globe} from "lucide-react";
export default function AboutUs() {
    return (
        <section>
            <NavigationMenu />
            <PageMetadata 
        title="About-us - Edvenswa Enterprises Website"
        description="Edvenswa Enterprises"
        keywords="Edvenswa Enterprises Software solutions, artificial intelligence, machine learning, business transformation, Edvenswa, AI consulting, enterprise AI"
        ogUrl="/"
        canonicalUrl="/"
      />
            <section className="h-screen flex flex-col items-center justify-center bg-white text-white text-3xl pb-20 px-4">
               

                <div className="w-full h-64 md:h-96 relative bg-gray-200">
        <Image 
          src="/about-us.jpg" 
          alt="Edvenswa Team in Office" 
          layout="fill" 
          objectFit="cover"
          priority
        />
      </div>
       <div className="py-4 text-center w-full">
                    <h2 className="uppercase tracking-wider text-gray-500 font-semibold">
                        <span className="bg-gray-200 px-4 py-2 text-gray-800 text-lg md:text-xl font-bold">ABOUT US</span>
                    </h2>
                </div>

                <div className="text-center mt-4">
                    <h2 className="text-2xl md:text-3xl text-black">
                        Driven by Empathy. Powered by Passion.
                    </h2>
                </div>
            </section>

            <section className="py-16 px-6">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">Global Presence</h2>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-blue-600" />
              </div>
              <h4 className="font-semibold text-xl mb-2">Middle East</h4>
              <p className="text-gray-600">
                Riyadh, Saudi Arabia<br />
                Dubai, UAE<br />
                Doha, Qatar
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="font-semibold text-xl mb-2">North America</h4>
              <p className="text-gray-600">
                New York, USA<br />
                Toronto, Canada<br />
                San Francisco, USA
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-purple-600" />
              </div>
              <h4 className="font-semibold text-xl mb-2">Asia-Pacific</h4>
              <p className="text-gray-600">
                Singapore<br />
                Mumbai, India<br />
                Sydney, Australia
              </p>
            </div>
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
        </section>
    );
}
