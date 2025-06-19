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
            <div className="w-full h-64 md:h-96 relative bg-gray-200">
        <Image 
          src="/about-us.jpg" 
          alt="Edvenswa Team in Office" 
          layout="fill" 
          objectFit="cover"
          priority
        />
      </div>
            <PageMetadata 
        title="About-us - Edvenswa Enterprises Website"
        description="Edvenswa Enterprises"
        keywords="Edvenswa Enterprises Software solutions, artificial intelligence, machine learning, business transformation, Edvenswa, AI consulting, enterprise AI"
        ogUrl="/"
        canonicalUrl="/"
      />
            <section className="py-6 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <div className="text-center my-2 px-4">
                    <h2 className="inline-block uppercase tracking-wider text-gray-800 font-semibold bg-gray-200 px-4 py-2 text-lg md:text-xl">
                        ABOUT US
                    </h2>
                </div>

                <div className="text-center mt-4">
                    <h2 className="text-2xl md:text-3xl text-black">
                        Driven by Empathy. Powered by Passion.
                    </h2>
                </div>
              </div>
            </div>

            </section>

            <section className="py-16 px-6 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80"
                alt="Why choose Softwairs team meeting"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
            <div>
              <h3 className="text-3xl font-bold mb-6">Why Choose Seekvens.ai</h3>

              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-lg mb-2">Technical Excellence</h4>
                  <p className="text-gray-600">
                    Expert team with deep expertise in data infrastructure, stream processing, and cloud technologies.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-lg mb-2">End-to-End Solutions</h4>
                  <p className="text-gray-600">
                    Comprehensive services from initial assessment to ongoing optimization and support.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-lg mb-2">Proven Methodology</h4>
                  <p className="text-gray-600">
                    Systematic approach ensuring successful implementation and continuous improvement of your data infrastructure.
                  </p>
                </div>
              </div>
            </div>
          </div>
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
