"use client";
import React from "react";
import NavigationMenu from "@/components/NavigationMenu";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import PageMetadata from "@/components/PageMetaData";
import Image from "next/image";
import { Globe } from "lucide-react";

export default function AboutUs() {
  return (
    <section>
      <NavigationMenu />

      {/* Hero Image */}
      <div className="w-full h-64 md:h-96 relative bg-gray-200">
        <Image
          src="/about-us.jpg"
          alt="Edvenswa Team in Office"
          layout="fill"
          objectFit="cover"
          priority
        />
      </div>

      {/* Metadata */}
      <PageMetadata
        title="About-us - Seekvens AI"
        description="Seekvens AI"
        keywords=""
        ogUrl="/"
        canonicalUrl="/"
      />

      {/* Title Section */}
      <section className="py-6 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
          <h2 className="inline-block uppercase tracking-wider text-teal-600 font-bold px-4 py-2 text-lg md:text-xl">
            About Us
          </h2>
            <h2 className="text-2xl md:text-3xl text-black mt-4">
              Driven by Empathy. Powered by Passion.
            </h2>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto">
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

      {/* Vision & Mission */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Circular Image */}
            <div className="relative w-full max-w-[600px] h-[400px] md:h-[600px] order-2 md:order-1 mx-auto md:mx-[5%]">
              <div className="absolute inset-0">
                <Image
                  src="/vision-mission-circle.png"
                  alt="Team Collaboration"
                  fill
                  className="rounded-full object-cover"
                  priority
                />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-50 h-50 flex items-center justify-center">
                  <Image
                    src="/SeekVens_logo.png"
                    alt="Seekvens Logo"
                    width={200}
                    height={210}
                    className="object-contain mt-[-80px]"
                  />
                </div>
              </div>
            </div>

            {/* Heading */}
            <div className="order-1 md:order-2">
              <div className="flex flex-col w-full md:w-[60%] px-4 md:px-0 md:text-left">
                <h2 className="text-3xl font-bold mb-4">Vision and Mission</h2>
                <p className="text-gray-600 mb-8">
                  Seekvens.ai is committed to delivering first-class technology solutions to industry leaders across the globe.
                </p>
              </div>
            </div>
          </div>

          {/* Cards */}
          <div className="relative z-10 -mt-24 md:-mt-32 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl px-4 mx-auto">
            <div className="bg-lime-50 rounded-lg p-6 md:p-8 shadow-lg">
              <div className="mb-4">
                <svg className="w-12 h-12 text-lime-500" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 4C4 4 1 12 1 12C1 12 4 20 12 20C20 20 23 12 23 12C23 12 20 4 12 4Z" stroke="currentColor" strokeWidth="2" />
                  <path d="M12 15C13.66 15 15 13.66 15 12C15 10.34 13.66 9 12 9C10.34 9 9 10.34 9 12C9 13.66 10.34 15 12 15Z" stroke="currentColor" strokeWidth="2" />
                </svg>
              </div>
              <h4 className="text-xl font-semibold mb-4">Our Vision</h4>
              <p className="text-gray-600">
              To empower enterprises with seamless observability and control over their data, in motion and at rest, so they can unlock its full potential. Through intelligent automation,advanced analytics, and continuous optimization, we strive to enhance data security, operational efficiency, and scalable growth across the enterprise landscape.
              </p>
            </div>

            <div className="bg-lime-50 rounded-lg p-6 md:p-8 shadow-lg">
              <div className="mb-4">
                <svg className="w-12 h-12 text-lime-500" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 12C22 17.52 17.52 22 12 22C6.48 22 2 17.52 2 12C2 6.48 6.48 2 12 2C17.52 2 22 6.48 22 12Z" stroke="currentColor" strokeWidth="2" />
                  <path d="M12 8V16M12 16L16 12M12 16L8 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h4 className="text-xl font-semibold mb-4">Our Mission</h4>
              <p className="text-gray-600">
              Our mission is to simplify, secure, and optimize enterprise data pipelines by delivering intelligent integrations and deep observability across the entire data lifecycle, whether in motion or at rest. As a trusted systems integration partner, we enable organizations to achievereal-time analytics, intelligent automation, and cost-effective optimization, transforming data into a strategic asset. Our solutions combine AI-powered intelligence withbest-in-class observability to drive actionable insights, enhance control, and accelerate enterprise agility in a data-driven world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-16 sm-mx-32 mx-10 bg-white overflow-hidden">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            OUR VALUED PARTNERS
          </h2>

          <div className="flex space-x-12 animate-[slide_25s_linear_infinite]">
            {/* First set of logos */}
            <div className="flex flex-shrink-0 items-center space-x-24">
              <Image
                src="/power-bi-logo-slider.png"
                alt="PowerBi"
                width={180}
                height={60}
                className="object-contain"
              />
              <Image
                src="/tableau-logo-slider.png"
                alt="tableau"
                width={180}
                height={60}
                className="object-contain"
              />
              <Image
                src="/zscalar.png"
                alt="zscalar"
                width={180}
                height={60}
                className="object-contain"
              />
              <Image
                src="/cribl.png"
                alt="cribl"
                width={180}
                height={60}
                className="object-contain"
              />
            </div>

            {/* Duplicate set for seamless loop */}
            <div className="flex flex-shrink-0 items-center space-x-24 pl-12">
              <Image
                src="/power-bi-logo-slider.png"
                alt="PowerBi"
                width={180}
                height={60}
                className="object-contain"
              />
              <Image
                src="/tableau-logo-slider.png"
                alt="tableau"
                width={180}
                height={60}
                className="object-contain"
              />
              <Image
                src="/zscalar.png"
                alt="zscalar"
                width={180}
                height={60}
                className="object-contain"
              />
              <Image
                src="/cribl.png"
                alt="cribl"
                width={180}
                height={60}
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Global Presence */}
      <section className="py-16 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">GLOBAL PRESENCE</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Middle East",
                locations: ["Riyadh, Saudi Arabia", "Dubai, UAE", "Doha, Qatar"],
                color: "blue",
              },
              {
                title: "North America",
                locations: ["New York, USA", "Toronto, Canada", "San Francisco, USA"],
                color: "green",
              },
              {
                title: "Asia-Pacific",
                locations: ["Singapore", "Mumbai, India", "Sydney, Australia"],
                color: "purple",
              },
            ].map(({ title, locations, color }) => (
              <div key={title} className="text-center">
                <div className={`w-16 h-16 bg-${color}-100 rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <Globe className={`w-8 h-8 text-${color}-600`} />
                </div>
                <h4 className="font-semibold text-xl mb-2">{title}</h4>
                <p className="text-gray-600">
                  {locations.map((loc) => (
                    <span key={loc}>
                      {loc}
                      <br />
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Back to Top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-8 right-8 bg-teal-500 text-white p-3 rounded-full shadow-lg hover:bg-teal-600"
        aria-label="Back to top"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>

      <Footer />
    </section>
  );
}
