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
                        VISION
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
            Our Vision

To empower enterprises with seamless observability and control over their data, in motion and at rest, so they can unlock its full potential.

Through intelligent automation, advanced analytics, and continuous optimization, we strive to enhance data security, operational efficiency, and scalable growth across the enterprise landscape.

Seek More from Your Data - every day, in every way.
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