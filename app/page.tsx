"use client"
import React from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { FaLinkedin, FaTwitter, FaFacebook } from 'react-icons/fa';
import { useState, useEffect } from 'react';
import NavigationMenu from '@/components/NavigationMenu';
import ContactForm from '@/components/ContactForm';
import PageMetadata from '@/components/PageMetaData';

const SimpleImageSlider = () => {
  const images = [
    { src: "/healtcarebanner.png", alt: "HealthCare" },
    { src: "/technology.jpg", alt: "Edvenswa Tech" },
    { src: "/edvenswa-epc.jpg", alt: "Edvenswa Epc" },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000);

    return () => clearInterval(intervalId);
  }, [images.length]);

  return (
    <div className="absolute w-full h-[75vh] md:h-[85vh] overflow-hidden">
      {/* Slider Images */}
      {images.map((image, index) => (
        <div
          key={index}
          className="absolute w-full h-full transition-transform duration-500 ease-in-out z-10"
          style={{
            transform: `translateX(${100 * (index - currentIndex)}%)`,
          }}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="100vw"
            style={{ objectFit: 'cover' }}
            priority={index === 0}
          />
        </div>
      ))}


      {/* Wave SVG Overlay */}
      <div className="absolute bottom-0 left-0 w-full h-[100px] overflow-hidden leading-[0] z-20">
  <svg
    className="w-full h-full -scale-y-100"  // Flips the wave vertically
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 1000 100"
    preserveAspectRatio="none"
  >
    <path
      className="fill-white"
      opacity="0.66"
      d="M734,67.3c-45.5,0-77.2-23.2-129.1-39.1c-28.6-8.7-150.3-10.1-254,39.1 
        s-91.7-34.4-149.2,0C115.7,118.3,0,39.8,0,39.8V0h1000v36.5c0,0-28.2-18.5-92.1-18.5C810.2,18.1,775.7,67.3,734,67.3z"
    />
    <path
      className="fill-white"
      opacity="0.33"
      d="M473,67.3c-203.9,88.3-263.1-34-320.3,0C66,119.1,0,59.7,0,59.7V0h1000v59.7 
        c0,0-62.1,26.1-94.9,29.3c-32.8,3.3-62.8-12.3-75.8-22.1C806,49.6,745.3,8.7,694.9,4.7S492.4,59,473,67.3z"
    />
    <path
      className="fill-white"
      d="M766.1,28.9c-200-57.5-266,65.5-395.1,19.5C242,1.8,242,5.4,184.8,20.6
        C128,35.8,132.3,44.9,89.9,52.5C28.6,63.7,0,0,0,0 h1000c0,0-9.9,40.9-83.6,48.1S829.6,47,766.1,28.9z"
    />
  </svg>
</div>

    </div>
  );
};

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
       <PageMetadata 
        title="Home - Edvenswa Enterprises Website"
        description="Edvenswa Enterprises"
        keywords="Edvenswa Enterprises Software solutions, artificial intelligence, machine learning, business transformation, Edvenswa, AI consulting, enterprise AI"
        ogUrl="/"
        canonicalUrl="/"
      />
      <Head>
        <title>Edvenswa - Driven by Empathy. Powered by Passion</title>
        <meta name="description" content="Edvenswa - Customer-first solutions across various industries" />
        <link rel="icon" href="/public/img/edvenswa-logo.png" />
        <link rel="shortcut icon" href="img/fav.png" />
      </Head>
      <NavigationMenu />
        
      
      {/* Hero Banner */}
      <div className="relative w-full h-screen">
        
        <SimpleImageSlider />
        {/* Overlay Image on top */}
              
      </div>
      

      {/* Tagline */}
 <div className="text-center py-10" style={{ marginTop: "-80px" }}>
  <h1 className="text-4xl font-bold text-teal-500">
    Driven by Empathy. Powered by Passion
  </h1>
</div>

      {/* Mission Statement */}

  <div className="bg-amber-50 rounded-lg mx-4 md:mx-20 p-8 mb-12  border-gray-300 ">
  <div className="flex flex-col md:flex-row items-center md:items-stretch gap-6">
   
    {/* Text Section */}
    <div className="md:w-1/2 text-gray-700 leading-relaxed h-full flex">
      
      <p >

        <div className="text-xl font-semibold mb-4 self-center">
        Edvenswa is a brand that embodies a customer-first philosophy, striving to understand customer
        needs and tailor solutions accordingly by leveraging innovative approaches to solve business
        challenges across the domains. Our mission is to forge lasting partnerships that empower our
        clients to thrive in an ever-evolving landscape.
</div>

      
<ul>
          <li className="text-gray-800 font-medium">We empower professionals across various industries.</li>
          <li className="text-gray-800 font-medium">We collaborate with startup founders and experts to leverage their skills for large enterprises.</li>
          <li className="text-gray-800 font-medium">We support healthcare providers in delivering holistic services.</li>
          <li className="text-gray-800 font-medium">We offer efficient procurement solutions to general contractors, and auto workshops.</li>
          <li className="text-gray-800 font-medium">We enhance digital marketing campaigns by partnering with influencers for better outcomes.</li>
        </ul>
  
</p>
    



        
        
    </div>
 
    {/* Image Section */}
    <div className="md:w-1/2"> 
      <img
        src="/enterprise.jpg" // Replace with the correct path
        alt="Business Collaboration"
        className="w-full h-full rounded-md object-cover"
      />
    </div>
 
  </div>
</div>
 



      {/* Services */}
      { /* <div className="text-center px-4 md:px-16 mb-16">
        <div className="space-y-4">
          <p className="text-gray-800 font-medium">We empower professionals across various industries.</p>
          <p className="text-gray-800 font-medium">We collaborate with startup founders and experts to leverage their skills for large enterprises.</p>
          <p className="text-gray-800 font-medium">We support healthcare providers in delivering holistic services.</p>
          <p className="text-gray-800 font-medium">We offer efficient procurement solutions to general contractors, and auto workshops.</p>
          <p className="text-gray-800 font-medium">We enhance digital marketing campaigns by partnering with influencers for better outcomes.</p>
        </div>
      </div>  */ }

      {/* About Us Business Areas Section */}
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

      <ContactForm/>


      {/* Stats */}
      <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 mb-16 px-4">
        <div className="text-center">
          <h3 className="text-3xl font-bold">16</h3>
          <p className="text-sm">Years<br />Proven Track Record</p>
        </div>
        <div className="h-12 w-px bg-gray-300 hidden md:block"></div>
        <div className="text-center">
          <h3 className="text-3xl font-bold">98%</h3>
          <p className="text-sm">Customer Retention</p>
        </div>
        <div className="h-12 w-px bg-gray-300 hidden md:block"></div>
        <div className="text-center">
          <h3 className="text-3xl font-bold">500+</h3>
          <p className="text-sm">Projects<br />We Have Completed</p>
        </div>
        <div className="h-12 w-px bg-gray-300 hidden md:block"></div>
        <div className="flex items-center">
          <Image src="/BSE-300x102.png" alt="BSE Logo" width={80} height={40} />
        </div>
        <div className="ml-4">
            <Link
              href="/contact-us"
              className="inline-block bg-teal-500 text-white px-4 py-2 rounded text-sm md:text-base"
            >
              Get in touch
            </Link>
        </div>
      </div>

      {/* Subscription */}
      {/* <div className="bg-gray-800 text-white py-12 px-4">
        <div className="container mx-auto flex flex-col md:flex-row gap-8 justify-between">
          <div className="md:w-1/2">
            <div className="max-w-md">
              <div className="mb-4">
                <input 
                  type="email" 
                  placeholder="Unlock Exclusive Updates. Subscribe Now" 
                  className="w-full px-4 py-2 bg-gray-700 rounded"
                />
              </div>
              <div className="flex items-start gap-2 mb-4">
                <input type="checkbox" id="privacyConsent" className="mt-1" />
                <label htmlFor="privacyConsent" className="text-sm">
                  I agree to the Privacy Policy and give my permission to process my personal data for the purposes specified in the Privacy Policy
                </label>
              </div>
              <button className="bg-teal-500 text-white px-4 py-2 rounded hover:bg-teal-600">
                Send
              </button>
            </div>
          </div>
          <div className="md:w-1/4 flex justify-center">
            <Image src="/MicrosoftTeams-image-8-150x150.png" alt="Certification Logo" width={120} height={120} />
          </div>
          <div className="md:w-1/4 text-center md:text-left">
            <div className="text-sm">
              <p>11205 Alpharetta Hwy,</p>
              <p>STE #D, Roswell, GA</p>
              <p>30076, USA</p>
              <p>T: 1-877-253-3484</p>
              <p>E: info@edvenswa.com</p>
            </div>
          </div>
        </div>
      </div> */}

      <div className="bg-gray-800 py-8 px-4 text-gray-300 relative">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-6">
            <div className="bg-white rounded-full p-2 shadow-md">
              <img src="/MicrosoftTeams-image-8-150x150.png" alt="EdVensWa Seal" className="h-16 w-16 object-contain" />
            </div>
            <div className="text-sm border-l border-gray-600 pl-6 h-full flex flex-col justify-center">
              <p>11205 Alpharetta Hwy,<br />STE H2, Roswell, GA<br />30076</p>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-start text-sm">
            <p>
              <span className="font-medium">Telephone: </span>
              <a href="tel:1-877-253-3484" className="hover:text-white transition-colors duration-200">1-877-253-3484</a>
            </p>
            <p className="mt-1">
              <span className="font-medium">Email: </span>
              <a href="mailto:info@edvenswa.com" className="hover:text-white transition-colors duration-200">info@edvenswa.com</a>
            </p>
          </div>

          <div className="flex items-center gap-6">
            <a href="https://www.linkedin.com/company/edvenswa-tech-llc/" className="flex flex-col items-center text-gray-400 hover:text-white transition-colors duration-200 group" aria-label="LinkedIn">
              <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16 8C17.6569 8 19 9.34315 19 11V20H16V11C16 10.4477 15.5523 10 15 10C14.4477 10 14 10.4477 14 11V20H11V11C11 9.34315 12.3431 8 14 8C14.6569 8 15.2813 8.21989 15.7778 8.61803L16 8ZM6 20H9V11H6V20ZM7.5 5C6.67157 5 6 5.67157 6 6.5C6 7.32843 6.67157 8 7.5 8C8.32843 8 9 7.32843 9 6.5C9 5.67157 8.32843 5 7.5 5Z"/>
                </svg>
              <span className="text-xs mt-1 group-hover:text-white transition-colors duration-200">LinkedIn</span>
            </a>
            <a href="https://twitter.com/edvenswa" className="flex flex-col items-center text-gray-400 hover:text-white transition-colors duration-200 group" aria-label="Twitter">
              <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.244 2.25H21.5L14.288 10.513L22 21.75H14.712L9.244 14.5L3.756 21.75H0.5L8.009 13.24L1.314 2.25H8.381L13.155 8.293L18.244 2.25ZM15.372 20.25H17.433L7.009 3.75H4.792L15.372 20.25Z"/>
                </svg>
              <span className="text-xs mt-1 group-hover:text-white transition-colors duration-200">Twitter</span>
            </a>
            <a href="https://m.facebook.com/edvenswa/" className="flex flex-col items-center text-gray-400 hover:text-white transition-colors duration-200 group" aria-label="Facebook">
              <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2ZM14.075 10.45H12.21V9.135C12.21 8.685 12.445 8.445 12.875 8.445H14.135V6.155C13.915 6.135 13.065 6.075 12.195 6.075C10.415 6.075 9.175 7.155 9.175 9.075V10.45H8V13.265H9.175V20H12.21V13.265H14.075L14.355 10.45Z"/>
                </svg>
              <span className="text-xs mt-1 group-hover:text-white transition-colors duration-200">Facebook</span>
            </a>
          </div>
        </div>

        <div className="container mx-auto mt-8 pt-4 border-t border-gray-700 text-center text-gray-500 text-sm flex flex-col md:flex-row justify-center items-center gap-4">
          <p>&copy; 2007-2025 Edvenswa All rights reserved</p>
          <div className="flex items-center space-x-4">
            <a href="/terms" className="hover:text-white transition-colors duration-200">Terms & Conditions</a>
            <a href="/privacypolicy" className="hover:text-white transition-colors duration-200">Privacy Policy</a>
          </div>
        </div>

        {/* Back to top button */}
      {/* <button 
        className="fixed bottom-6 right-6 bg-teal-500 text-white p-3 rounded-full shadow-lg hover:bg-teal-600"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <ArrowUp className="h-5 w-5" />
      </button> */}
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-4 border-t border-gray-700">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm">
            <div>
              <p>© 2007-2025 Edvenswa All rights reserved</p>
            </div>
            <div className="flex gap-4 mt-2 md:mt-0">
              <Link href="/terms" className="text-gray-300 hover:text-white">Terms & Conditions</Link>
              <Link href="/privacypolicy" className="text-gray-300 hover:text-white">Privacy Policy</Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to top button */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 bg-teal-500 text-white p-3 rounded-full shadow-lg hover:bg-teal-600"
        aria-label="Back to top"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </div>
  );
}
