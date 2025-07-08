"use client";
import React from "react";
import NavigationMenu from "@/components/NavigationMenu";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import PageMetadata from "@/components/PageMetaData";
import Image from "next/image";
import { Globe } from "lucide-react";

export default function AboutUs() {

  const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-teal-600 mr-2 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );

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
              Driven by Empathy Powered by Passion.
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
              <h3 className="text-3xl font-bold mb-6">
                Why Choose Seekvens.ai
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-lg mb-2">
                    Technical Excellence
                  </h4>
                  <p className="text-gray-600">
                    Expert team with deep expertise in data infrastructure,
                    stream processing, and cloud technologies.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-2">
                    End-to-End Solutions
                  </h4>
                  <p className="text-gray-600">
                    Comprehensive services from initial assessment to ongoing
                    optimization and support.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-2">
                    Proven Methodology
                  </h4>
                  <p className="text-gray-600">
                    Systematic approach ensuring successful implementation and
                    continuous improvement of your data infrastructure.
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
                  Seekvens.ai is committed to delivering first-class technology
                  solutions to industry leaders across the globe.
                </p>
              </div>
            </div>
          </div>

          {/* Cards */}
          <div className="relative z-10 -mt-24 md:-mt-32 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl px-4 mx-auto">
            <div className="bg-white rounded-lg p-6 md:p-8 shadow-lg">
              <div className="mb-4">
                <svg
                  className="w-12 h-12 text-[#008081]"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 4C4 4 1 12 1 12C1 12 4 20 12 20C20 20 23 12 23 12C23 12 20 4 12 4Z"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M12 15C13.66 15 15 13.66 15 12C15 10.34 13.66 9 12 9C10.34 9 9 10.34 9 12C9 13.66 10.34 15 12 15Z"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <h4 className="text-xl font-semibold mb-4">Our Vision</h4>
              <p className="text-gray-600">
                To empower enterprises with seamless observability and control
                over their data, in motion and at rest, so they can unlock its
                full potential. Through intelligent automation,advanced
                analytics, and continuous optimization, we strive to enhance
                data security, operational efficiency, and scalable growth
                across the enterprise landscape.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 md:p-8 shadow-lg">
              <div className="mb-4">
                <svg
                  className="w-12 h-12 text-[#008081]"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M22 12C22 17.52 17.52 22 12 22C6.48 22 2 17.52 2 12C2 6.48 6.48 2 12 2C17.52 2 22 6.48 22 12Z"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M12 8V16M12 16L16 12M12 16L8 12"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h4 className="text-xl font-semibold mb-4">Our Mission</h4>
              <p className="text-gray-600">
                Our mission is to simplify, secure, and optimize enterprise data
                pipelines by delivering intelligent integrations and deep
                observability across the entire data lifecycle, whether in
                motion or at rest. As a trusted systems integration partner, we
                enable organizations to achievereal-time analytics, intelligent
                automation, and cost-effective optimization, transforming data
                into a strategic asset. Our solutions combine AI-powered
                intelligence withbest-in-class observability to drive actionable
                insights, enhance control, and accelerate enterprise agility in
                a data-driven world.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="max-w-7xl mx-auto px-4 py-12">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              Meet Our Leadership
            </h1>
            <p className="text-lg text-gray-600 font-light">
              Seasoned Data Professionals United By Passion & Experience
            </p>
          </div>

          {/* Leadership Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 justify-items-center">
            {/* Card 1 */}
            <div className="w-80 h-[450px] bg-white rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
              <div className="h-60 relative">
                <img
                  src="https://media.licdn.com/dms/image/v2/D5603AQHDWxfPZU2LgQ/profile-displayphoto-shrink_200_200/B56ZTt625HHEAY-/0/1739158417988?e=1757548800&v=beta&t=SJCFmw5ovgFRJ9l6yXGB81GLww3bUEYzsme5PKjEE2w"
                  alt="Profile"
                  className="absolute inset-0 w-full h-full"
                />
                {/* <div className="absolute top-3 right-3 w-6 h-6 bg-white bg-opacity-20 rounded-full backdrop-blur-sm"></div> */}
              </div>
              <div className="p-2 relative flex-1 flex flex-col">
                <div className="absolute -top-3 left-4 bg-gradient-to-r from-teal-400 to-teal-600 text-white px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide shadow-md">
                  Executive
                </div>
                <div className="mt-3 flex-1">
                  <h3 className="text-xl font-semibold text-gray-800 mb-1">
                    Jaya Prakash Nellore
                  </h3>
                  <p className="text-sm text-gray-600 font-medium mb-2 text-[#127c80]">
                    Co Founder
                  </p>
                  <p className="text-sm text-gray-700 leading-relaxed line-clamp-5 pb-3">
                    Jaya Prakash (JP) Nellore is a seasoned data and analytics leader with over 20 years of experience driving cloud transformation and AI-powered insights across industries, particularly in healthcare and enterprise services.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="w-80 h-[450px] bg-white rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
              <div className="h-60 relative">
                <img
                  src="https://media.licdn.com/dms/image/v2/D4D03AQFqd2FK2VuY8Q/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1729723760274?e=2147483647&v=beta&t=ZToVq75TiKOCMU3k_Hem13tV-amE-cuKunOy2d6vqIM"
                  alt="Profile"
                  className="absolute inset-0 w-full h-full "
                />
                {/* <div className="absolute top-3 right-3 w-6 h-6 bg-white bg-opacity-20 rounded-full backdrop-blur-sm"></div> */}
              </div>
              <div className="p-2 relative flex-1 flex flex-col">
                <div className="absolute -top-3 left-4 bg-gradient-to-r from-teal-400 to-teal-600 text-white px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide shadow-md">
                  Executive
                </div>
                <div className="mt-3 flex-1">
                  <h3 className="text-xl font-semibold text-gray-800 mb-1">
                    USS Uppuluri
                  </h3>
                  <p className="text-sm text-gray-600 font-medium mb-2 text-[#127c80]">
                    Co Founder
                  </p>
                  <p className="text-sm text-gray-700 leading-relaxed line-clamp-5 pb-3">
                    USS Uppuluri is a visionary entrepreneur and seasoned technology executive, he brings over two decades of experience in building scalable technology ventures and transforming forward-thinking ideas into sustainable businesses.
                  </p>
                </div>
              </div>
            </div>
            {/* <div className="w-80 h-[450px] bg-white rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
              <div className="h-60 relative">
                <img
                  src="https://media.licdn.com/dms/image/v2/C5603AQHP9vNGj9TkKw/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1655084117290?e=1757548800&v=beta&t=Tum0IOq5HPy0P9hbhD2mEOWTnsVwxdNyNa2SLaPtXN8"
                  alt="Profile"
                  className="absolute inset-0 w-full h-full"
                />
                <div className="absolute top-3 right-3 w-6 h-6 bg-white bg-opacity-20 rounded-full backdrop-blur-sm"></div>
              </div>
              <div className="p-2 relative flex-1 flex flex-col">
                <div className="absolute -top-3 left-4 bg-gradient-to-r from-teal-400 to-teal-600 text-white px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide shadow-md">
                  Executive
                </div>
                <div className="mt-3 flex-1">
                  <h3 className="text-xl font-semibold text-gray-800 mb-1">
                    Muralidhar Vemulapalli
                  </h3>
                  <p className="text-sm text-gray-600 font-medium mb-2 text-[#127c80]">
                    Strategic Advisor
                  </p>
                  <p className="text-sm text-gray-700  leading-relaxed line-clamp-5 pb-3">
                    Muralidhar Vemulapalli brings 25+ years of global tech leadership to Seekvens.ai, guiding architecture, innovation, and platform strategy. He aligns technology with business goals to deliver scalable, future-ready systems.
                  </p>
                </div>
              </div>
            </div> */}

            {/* Card 3 */}
            <div className="w-80 h-[450px] bg-white rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
              <div className="h-60 relative">
                <img
                  src="https://static.vecteezy.com/system/resources/previews/039/845/007/non_2x/placeholder-avatar-female-person-default-woman-avatar-image-gray-profile-anonymous-face-picture-illustration-isolated-on-white-vector.jpg"
                  alt=" Sowjanya Dittakavi img"
                  className="absolute inset-0 w-full h-full"
                />
                {/* <div className="absolute top-3 right-3 w-6 h-6 bg-white bg-opacity-20 rounded-full backdrop-blur-sm"></div> */}
              </div>
              <div className="p-2 relative flex-1 flex flex-col">
                <div className="mt-3 flex-1">
                  <h3 className="text-xl font-semibold text-gray-800 mb-1">
                    Sowjanya Dittakavi
                  </h3>
                  <p className="text-sm text-gray-600 font-medium text-[#127c80] mb-2">
                    Operations & Marketing Manager
                  </p>
                  <p className="text-sm text-gray-700 leading-relaxed line-clamp-5 pb-3">
                    Sowjanya Dittakavi is the Operations and Marketing Manager at Seekvens.ai, leading partner enablement, delivery operations, key marketing efforts, and offshore team performance to ensure efficient execution.
                  </p>
                </div>
              </div>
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
              <Image
                src="/Dynatrace.png"
                alt="Dynatrace"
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
              <Image
                src="/Dynatrace.png"
                alt="Dynatrace"
                width={180}
                height={60}
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Global Presence */}
      <section className="py-16 px-6">
        <div className="container mx-auto text-center">
          <section id="about" className="py-20 bg-gray-50">
            <div className="container mx-auto px-6">
              <h2 className="text-4xl font-bold text-center mb-16">
                Global Presence
              </h2>

              {/* First row with 3 cards: Atlanta, Texas, Bangalore */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
                {/* Atlanta, Georgia */}
                <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  <div className="p-8">
                    <div className="flex items-center justify-center mb-6">
                      <svg className="lucide lucide-globe h-16 w-16 text-teal-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                        <path d="M2 12h20" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold mb-4">Atlanta, Georgia</h3>
                    <p className="text-gray-600 mb-4">Global Headquarters</p>
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <CheckIcon />
                        <span>
                          Nerve center for enterprise leadership,
                          cross-functional decision-making, and organizational
                          strategy
                        </span>
                      </li>
                      <li className="flex items-start">
                        <CheckIcon />
                        <span>
                          Well-connected to financial, logistics, and technology
                          corridors across the U.S. Southeast
                        </span>
                      </li>
                      <li className="flex items-start">
                        <CheckIcon />
                        <span>
                          Home to executive leadership, global planning teams,
                          and key client engagement functions
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Prosper, Texas */}
                <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  <div className="p-8">
                    <div className="flex items-center justify-center mb-6">
                      <svg
                        className="lucide lucide-landmark h-16 w-16 text-teal-600"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M3 22h18M6 18V10M10 18V10M14 18V10M18 18V10M2 10h20L12 2z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold mb-4">Prosper, Texas</h3>
                    {/* <p className="text-gray-600 mb-4">Global Headquarters</p> */}
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <CheckIcon />
                        <span>
                          Strategic proximity to major tech hubs and enterprise
                          clients in North America
                        </span>
                      </li>
                      <li className="flex items-start">
                        <CheckIcon />
                        <span>
                          Central location for coordinating global operations
                          and client services
                        </span>
                      </li>
                      <li className="flex items-start">
                        <CheckIcon />
                        <span>
                          Access to rich talent pool from Texas's growing tech
                          ecosystem
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Bangalore */}
                <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  <div className="p-8">
                    <div className="flex items-center justify-center mb-6">
                      <svg
                        className="lucide lucide-users-round h-16 w-16 text-teal-600"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M18 21a8 8 0 0 0-16 0" />
                        <circle cx="10" cy="8" r="5" />
                        <path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold mb-4">Bangalore</h3>
                    <p className="text-gray-600 mb-4">Technical Excellence</p>
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <CheckIcon />
                        <span>
                          Premier talent hub for AI and machine learning
                          expertise
                        </span>
                      </li>
                      <li className="flex items-start">
                        <CheckIcon />
                        <span>
                          Home to our advanced R&D center for data processing
                          innovations
                        </span>
                      </li>
                      <li className="flex items-start">
                        <CheckIcon />
                        <span>
                          Strategic partnerships with leading tech institutions
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Second row with 2 cards: Hyderabad and San Jose */}
              <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
                {/* Hyderabad */}
                <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  <div className="p-8">
                    <div className="flex items-center justify-center mb-6">
                      <svg
                        className="lucide lucide-clock3 h-16 w-16 text-teal-600"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16.5 12" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold mb-4">Hyderabad</h3>
                    <p className="text-gray-600 mb-4">Operational Excellence</p>
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <CheckIcon />
                        <span>
                          24/7 operational coverage ensuring continuous support
                          for global clients
                        </span>
                      </li>
                      <li className="flex items-start">
                        <CheckIcon />
                        <span>
                          Rich ecosystem of tech talent specializing in data
                          engineering
                        </span>
                      </li>
                      <li className="flex items-start">
                        <CheckIcon />
                        <span>
                          Specialized team for complex data integration
                          solutions
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* San Jose */}
                <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  <div className="p-8">
                    <div className="flex items-center justify-center mb-6">
                      <svg
                        className="lucide lucide-briefcase h-16 w-16 text-teal-600"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <rect width="20" height="14" x="2" y="7" rx="2" />
                        <path d="M16 3h-8a2 2 0 0 0-2 2v2h12V5a2 2 0 0 0-2-2Z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold mb-4">San Jose, CA</h3>
                    <p className="text-gray-600 mb-4">
                      Innovation & Collaboration
                    </p>
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <CheckIcon />
                        <span>
                          Positioned to support strategic collaboration across
                          product, engineering, and client success teams
                        </span>
                      </li>
                      <li className="flex items-start">
                        <CheckIcon />
                        <span>
                          Contributes to early-stage research and exploration of
                          emerging technologies
                        </span>
                      </li>
                      <li className="flex items-start">
                        <CheckIcon />
                        <span>
                          Aligned with long-term goals around innovation,
                          scalability, and technical growth
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>

      {/* Back to Top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-8 right-8 bg-teal-500 text-white p-3 rounded-full shadow-lg hover:bg-teal-600"
        aria-label="Back to top"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 10l7-7m0 0l7 7m-7-7v18"
          />
        </svg>
      </button>

      <Footer />
    </section>
  );
}