"use client"
import React from 'react';
import Link from 'next/link';
import NavigationMenu from '@/components/NavigationMenu';
import Footer from '@/components/Footer';
import Image from 'next/image';
import {ServiceCard} from '@/components/Card';
import { CircleCheck } from 'lucide-react';
import { useEffect, useState } from 'react';


const LogoSlider = () => {
  const logos = [
    { src: "/logos/hewlett-packard-enterprise-silver-partner-vector-logo-q6os1sgajydacxw5tchzdzjwpehx8be1kph6dluoe8.png", alt: "Logo 1" },
    { src: "/logos/LenovoBP-POS-color-q6os1sgajydacxw5tchzdzjwpehx8be1kph6dluoe8.png", alt: "Logo 2" },
    { src: "/logos/pngfind.com-registered-logo-png-2230159-q6os1te4qsekojusnuwlyhbdasdag0hrwu4nuvta80.png", alt: "Logo 3" },
    { src: "/logos/cisco.png", alt: "Logo 4" },
    { src: "/logos/Ubiqity.png", alt: "Logo 5" },
    { src: "/logos/Acronis.png", alt: "Logo 6" },
    { src: "/logos/Intel.png", alt: "Logo 7" },
  ];

  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 7;

  useEffect(() => {
    const intervalId = setInterval(() => {
      setStartIndex((prevIndex) => (prevIndex + 1) % logos.length);
    }, 2000);

    return () => clearInterval(intervalId);
  }, [logos.length]);

  // Create circular window of 5 logos
  const getVisibleLogos = () => {
    const visible: { src: string; alt: string; }[] = [];
    for (let i = 0; i < visibleCount; i++) {
      visible.push(logos[(startIndex + i) % logos.length]);
    }
    return visible;
  };

  const visibleLogos = getVisibleLogos();

  return (
    <div className="w-full bg-white py-4">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center gap-4 transition-all duration-700 ease-in-out">
          {visibleLogos.map((logo, idx) => (
            <div key={idx} className="relative w-28 h-16">
              <Image
                src={logo.src}
                alt={logo.alt}
                fill
                style={{ objectFit: 'contain' }}
                sizes="20vw"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const TestimonialSlider = () => {
    const testimonials = [
      {
        id: 1,
        quote: "We were very impressed by their robust recruitment process, which is one of the main reasons we chose to work with them. They have a strong team of highly qualified resources.",
        name: "Kevin Parks",
        title: "Co-Founder & COO, Stolle",
        avatar: "/ameer-basheer-ABuzWPku1Ug-unsplash.jpg"
      },
      {
        id: 2,
        quote: "Tecnologia proactive collaborative approach has been critical in helping us build an IT infrastructure that enables our success today and supports our long-term positioning strategy.",
        name: "Sarah Johnson",
        title: "CTO, TechVision Inc",
        avatar: "/andrew-power-y9L5-wmifaY-unsplash.jpg"
      },
      {
        id: 3,
        quote: "I’ve been a customer for more than a decade. Tecnologia is an example of the way Managed Services should be done. They do their very best to make sure you succeed.",
        name: "Michael Chen",
        title: "Product Manager, InnovateLab",
        avatar: "/GettyImages-1290488236-150x150.jpg"
      }
    ];
  
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);
  
    const nextTestimonial = () => {
      if (isAnimating) return;
      
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prevIndex) => 
          prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
        );
        setIsAnimating(false);
      }, 150);
    };
  
    const prevTestimonial = () => {
      if (isAnimating) return;
      
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prevIndex) => 
          prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
        );
        setIsAnimating(false);
      }, 150);
    };
  
    const currentTestimonial = testimonials[currentIndex];
  
    return (
      <div className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          {/* Header */}
          <div className="mb-4">
            <p className="text-sm text-gray-500 uppercase tracking-wider mb-2">
              WHAT OUR CUSTOMERS SAY
            </p>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              Our Customers Say
            </h2>
            <div className="w-12 h-1 bg-teal-400 mx-auto"></div>
          </div>
  
          {/* Testimonial Content */}
          <div className="relative min-h-64 flex items-center justify-center">
            <div 
              className={`transition-all duration-300 ease-in-out ${
                isAnimating ? 'opacity-0 transform scale-95' : 'opacity-100 transform scale-100'
              }`}
            >
              {/* Quote */}
              <div className="mb-8">
                <blockquote className="text-xl md:text-2xl text-gray-700 leading-relaxed max-w-3xl mx-auto">
                  &quot;{currentTestimonial.quote}&quot;
                </blockquote>
              </div>
  
              {/* Author Info */}
              <div className="flex items-center justify-center space-x-4">
                <img 
                  src={currentTestimonial.avatar}
                  alt={currentTestimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="text-left">
                  <p className="font-semibold text-gray-800 text-lg">
                    {currentTestimonial.name}
                  </p>
                  <p className="text-gray-600 text-sm">
                    {currentTestimonial.title}
                  </p>
                </div>
              </div>
            </div>
          </div>
  
          {/* Navigation */}
          <div className="flex items-center justify-center space-x-8 mt-8">
            {/* Previous Button */}
            <button
              onClick={prevTestimonial}
              className="p-3 rounded-full border border-gray-300 hover:border-teal-400 hover:bg-teal-50 transition-colors duration-200 group"
              disabled={isAnimating}
            >
              <svg 
                className="w-6 h-6 text-gray-600 group-hover:text-teal-600 transition-colors duration-200" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
  
            {/* Dots Indicator */}
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    if (!isAnimating && index !== currentIndex) {
                      setIsAnimating(true);
                      setTimeout(() => {
                        setCurrentIndex(index);
                        setIsAnimating(false);
                      }, 150);
                    }
                  }}
                  className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                    index === currentIndex 
                      ? 'bg-teal-500' 
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
  
            {/* Next Button */}
            <button
              onClick={nextTestimonial}
              className="p-3 rounded-full border border-gray-300 hover:border-teal-400 hover:bg-teal-50 transition-colors duration-200 group"
              disabled={isAnimating}
            >
              <svg 
                className="w-6 h-6 text-gray-600 group-hover:text-teal-600 transition-colors duration-200" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
  
          {/* Counter */}
          <div className="mt-6">
            <p className="text-sm text-gray-500">
              {currentIndex + 1} of {testimonials.length}
            </p>
          </div>
        </div>
      </div>
    );
  };


export default function Business() {
    return (
      <section>
        <NavigationMenu />
        <div>
          <div className="relative w-full h-[60vh] md:h-screen bg-gradient-to-b from-[#52B7B7] to-white border-b-2 border-gray-200">
            <div className="w-full md:w-[38%] pt-10 px-4 md:pl-8">
              <p className="text-3xl md:text-5xl font-bold">IT Support Services​</p>
              <p className="text-lg md:text-2xl mt-3 mb-1">Get Your Business and IT Strategies Aligned</p>
              <p className="py-5 text-sm md:text-lg font-normal">
                Information technology (IT) support comprises procedures
                intended to maintain failsafe IT workflows and reduce IT costs.
                Edvenswa’s IT support services are backed with 15 years of
                experience in help desk and application support and include IT
                help desk, Network Operations Center (NOC) and software support
                to guarantee superior user experience and on-the-go improvement
                of your IT processes.
              </p>
              <Link
                href="/contact-us"
                className="inline-block bg-teal-500 text-white px-4 py-2 rounded text-sm md:text-base"
              >
                Get in touch
              </Link>
            </div>
          </div>

          {/* Service Card Section */}
          <div className="px-4 pb-10">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-800 pb-5 pt-10">
              What You Get with IT Support Services
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10">
              <ServiceCard
                icon={null}
                title={"Multi-tier incident resolution pipeline:"}
                services={[
                  "L1. A user support team",
                  "L2. A technical support team",
                  "L3. A team of software engineers",
                ]}
                desc={null}
              />
              <ServiceCard
                icon={null}
                title={
                  "Detailed descriptions of the IT infrastructure and operating procedures:"
                }
                services={[
                  "SOPs for ticket resolution, change and incident management, CI/CD flows",
                  "Network maps",
                  "Configuration management database",
                  "Infrastructure improvement plan",
                ]}
                desc={null}
              />
              <ServiceCard
                icon={null}
                title={"Self-service training materials for users:"}
                services={["Knowledge base articles", "FAQs", "User manuals"]}
                desc={null}
              />
              <ServiceCard
                icon={null}
                title={"User satisfaction and adoption improvements"}
                services={[
                  "UX testing/monitoring",
                  "Surveys and user experience studies with CSAT improvement plans based on their results",
                ]}
                desc={null}
              />
              <ServiceCard
                icon={null}
                title={"Regulatory compliance assessments"}
                services={[
                  "IT environment benchmarking against PCI DSS, HIPAA, etc",
                  "Compliance gap mitigation plans",
                ]}
                desc={null}
              />
              <ServiceCard
                icon={null}
                title={"Regular and transparent reporting"}
                services={[
                  "Service level reports",
                  "Maintenance reports",
                  "Health check reports",
                  "Security assessment reports",
                  "Incident reports with root cause analysis",
                ]}
                desc={null}
              />
            </div>
          </div>

          {/* Fourth Section */}
          <div className="px-4 pb-10 my-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 pb-5 pt-10">
              Why Choose Edvenswa
            </h2>
            <LogoSlider />
            <div className="pl-4 md:pl-6 pt-8 flex items-start gap-4 text-sm md:text-md font-medium text-gray-500">
              <CircleCheck className="text-teal-500 flex-shrink-0 w-6 h-6" />
              <p>34 years in the IT industry and 13 years of experience in ITSM.</p>
            </div>
            <div className="pl-4 md:pl-6 pt-2 flex items-start gap-4 text-sm md:text-md font-medium text-gray-500">
              <CircleCheck className="text-teal-500 flex-shrink-0 w-6 h-6" />
              <p>
                An expert IT team holding a range of certificates, among which
                are AWS Certified Solution Architect, Red Hat Certified System
                Administrator (RHCSA), Microsoft Certified Professional (MCP),
                AWS Certified SysOps Administrator (SOA).
              </p>
            </div>
            <div className="pl-4 md:pl-6 pt-2 flex items-start gap-4 text-sm md:text-md font-medium text-gray-500">
              <CircleCheck className="text-teal-500 flex-shrink-0 w-6 h-6" />
              <p>
                Ability to bring excellence and innovation to each project, as
                proved by the prestigious Global Outsourcing 100 listing.
              </p>
            </div>
            <div className="pl-4 md:pl-6 pt-2 flex items-start gap-4 text-sm md:text-md font-medium text-gray-500">
              <CircleCheck className="text-teal-500 flex-shrink-0 w-6 h-6" />
              <p>
                Having industry-wide experience - healthcare, retail,
                manufacturing, financial services, marketing and advertising,
                etc. - we apply personal approach to each customer.
              </p>
            </div>
            <div className="pl-4 md:pl-6 pt-2 flex items-start gap-4 text-sm md:text-md font-medium text-gray-500">
              <CircleCheck className="text-teal-500 flex-shrink-0 w-6 h-6" />
              <p>
                Ensuring pricing transparency and SLA flexibility. We are quick
                to provide a custom quote upon request.
              </p>
            </div>
            <div className="pl-4 md:pl-6 pt-2 flex items-start gap-4 text-sm md:text-md font-medium text-gray-500">
              <CircleCheck className="text-teal-500 flex-shrink-0 w-6 h-6" />
              <p>
                Mature quality management system testified with ISO 9001
                certification to ensure value-driven service delivery.
              </p>
            </div>
            <div className="pl-4 md:pl-6 pt-2 flex items-start gap-4 text-sm md:text-md font-medium text-gray-500">
              <CircleCheck className="text-teal-500 flex-shrink-0 w-6 h-6" />
              <p>
                ISO 27001-certified information security management system to
                assure the rock-solid safety of the customers&apos; data we access.
              </p>
            </div>
            <div className="pl-4 md:pl-6 pt-2 flex items-start gap-4 text-sm md:text-md font-medium text-gray-500">
              <CircleCheck className="text-teal-500 flex-shrink-0 w-6 h-6" />
              <p>
                Safety of the customers&apos; data we access ensured by the ISO 27001-certified unfailing security management system.
              </p>
            </div>
          </div>

          {/* Fifth Section */}
          <div className="px-4 pb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 pb-5 pt-10">
              Competitive Traits of Edvenswa&apos;s IT Support Services
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10">
              <ServiceCard
                icon={"Star"}
                title={"Feasibility Analysis of IT Support Projects"}
                services={["Before we take up your app or infrastructure support, we analyze TCO and ROI of supported assets and assess how far these financial estimates will be improved after we commence the support."]}
                desc={null}
              />
              <ServiceCard
                icon={"Star"}
                title={"Result Oriented Service &amp; Transparent Reporting"}
                services={["Our IT support activities and service quality are reflected in regular reports with clear metrics for strict compliance with service level objectives. We use the following KPIs:",
                  "Change requests implemented.",
                  "Change requests waiting in the backlog.",
                  "Satisfaction of key stakeholders.",
                  "User satisfaction.",
                  "Application availability.",
                  "MTTR (Mean Time to Recovery)."
                ]}
                desc={null}
              />
              <ServiceCard
                icon={"Star"}
                title={"Focus On Long Term Collaboration"}
                services={["We believe that long-term IT support is mutually beneficial for a customer and a service provider, as a longer service term means fewer transition periods and integration phases for the customer and well-tailored working routines for the support team."]}
                desc={null}
              />
            </div>
          </div>

          <div className="pl-4 md:pl-6 pt-2 flex items-start gap-4 text-sm md:text-md font-medium text-gray-500 mb-2">
            <CircleCheck className="text-teal-500 flex-shrink-0 w-6 h-6" />
            <p>
              ISO 27001-certified information security management system to assure the rock-solid safety of the customers&apos; data we access.
            </p>
          </div>
          <div className="pl-4 md:pl-6 pt-2 flex items-start gap-4 text-sm md:text-md font-medium text-gray-500 mb-2">
            <CircleCheck className="text-teal-500 flex-shrink-0 w-6 h-6" />
            <p>
              Safety of the customers&apos; data we access ensured by the ISO 27001-certified unfailing security management system.
            </p>
          </div>

          {/* Testimonial Slider */}
          <div className="pt-10">
            <TestimonialSlider />
          </div>

          <Footer />
        </div>
      </section>
    );
}