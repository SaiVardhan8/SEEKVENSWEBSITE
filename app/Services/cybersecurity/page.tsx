"use client"
import React from 'react';
import Link from 'next/link';
import NavigationMenu from '@/components/NavigationMenu';
import Footer from '@/components/Footer';
import Image from 'next/image';
import { ServiceCard } from '@/components/Card';
import { CircleCheck, MessageSquare, Cog, Gauge, CodeXml, Monitor, Smartphone, Globe, Mail, Cloudy, ShieldPlus, Flame, ShieldHalf } from 'lucide-react';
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
            className={`transition-all duration-300 ease-in-out ${isAnimating ? 'opacity-0 transform scale-95' : 'opacity-100 transform scale-100'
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
                className={`w-3 h-3 rounded-full transition-colors duration-200 ${index === currentIndex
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
            <p className="text-3xl md:text-5xl font-bold">Cybersecurity Services​</p>
            <p className="pt-5 text-sm md:text-lg font-normal">Protect Your Applications and Network</p>
            <p className="pt-5 text-xs md:text-md font-normal pb-5">
              In cybersecurity since 2003, Edvenswa offers businesses in 30+
              industries a full range of information security services. We
              help minimize cyber risks and avoid devastating consequences of
              cyberattacks.
            </p>
            <Link
              href="/contact-us"
              className="inline-block bg-teal-500 text-white px-4 py-2 rounded text-sm md:text-base"
            >
              Get in touch
            </Link>
          </div>
        </div>

        {/* Second Section */}
        <div className="px-4 pt-10 my-10">
          <p className="pl-4 text-lg md:text-2xl font-medium">Why Edvenswa</p>
          <LogoSlider />
          <div className="pl-4 md:pl-6 pt-8 flex items-start gap-4 text-sm md:text-md font-medium text-gray-500 mb-2">
            <CircleCheck className="text-teal-500 flex-shrink-0 w-6 h-6" />
            <p>34 years in the IT industry and 13 years of experience in ITSM.</p>
          </div>
          <div className="pl-4 md:pl-6 flex items-start gap-4 text-sm md:text-md font-medium text-gray-500 mb-2">
            <CircleCheck className="text-teal-500 flex-shrink-0 w-6 h-6" />
            <p>
              An expert IT team holding a range of certificates, among which
              are AWS Certified Solution Architect, Red Hat Certified System
              Administrator (RHCSA), Microsoft Certified Professional (MCP),
              AWS Certified SysOps Administrator (SOA).
            </p>
          </div>
          <div className="pl-4 md:pl-6 flex items-start gap-4 text-sm md:text-md font-medium text-gray-500 mb-2">
            <CircleCheck className="text-teal-500 flex-shrink-0 w-6 h-6" />
            <p>
              Ability to bring excellence and innovation to each project, as
              proved by the prestigious Global Outsourcing 100 listing.
            </p>
          </div>
          <div className="pl-4 md:pl-6 flex items-start gap-4 text-sm md:text-md font-medium text-gray-500 mb-2">
            <CircleCheck className="text-teal-500 flex-shrink-0 w-6 h-6" />
            <p>
              Having industry-wide experience - healthcare, retail,
              manufacturing, financial services, marketing and advertising,
              etc. - we apply personal approach to each customer.
            </p>
          </div>
          <div className="pl-4 md:pl-6 flex items-start gap-4 text-sm md:text-md font-medium text-gray-500 mb-2">
            <CircleCheck className="text-teal-500 flex-shrink-0 w-6 h-6" />
            <p>
              Ensuring pricing transparency and SLA flexibility. We are quick
              to provide a custom quote upon request.
            </p>
          </div>
          <div className="pl-4 md:pl-6 flex items-start gap-4 text-sm md:text-md font-medium text-gray-500 mb-2">
            <CircleCheck className="text-teal-500 flex-shrink-0 w-6 h-6" />
            <p>
              Mature quality management system testified with ISO 9001
              certification to ensure value-driven service delivery.
            </p>
          </div>
          <div className="pl-4 md:pl-6 flex items-start gap-4 text-sm md:text-md font-medium text-gray-500 mb-2">
            <CircleCheck className="text-teal-500 flex-shrink-0 w-6 h-6" />
            <p>
              ISO 27001-certified information security management system to
              assure the rock-solid safety of the customers&apos; data we access.
            </p>
          </div>
          <div className="pl-4 md:pl-6 flex items-start gap-4 text-sm md:text-md font-medium text-gray-500">
            <CircleCheck className="text-teal-500 flex-shrink-0 w-6 h-6" />
            <p>
              Safety of the customers’ data we access ensured by the ISO
              27001-certified unfailing security management system.
            </p>
          </div>
        </div>

        {/* service card section */}
        <div className="px-4 pb-10">
          <h2 className="text-2xl md:text-4xl font-bold text-gray-800 pb-5 pt-10">
            Cybersecurity Services by Edvenswa
          </h2>
          <h2 className="text-sm md:text-2xl text-gray-700 pb-5 pt-2">
            We offer our customers a variety of cybersecurity services to:
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-10">
            <ServiceCard
              icon={"Settings"}
              title={"Managed Security Services"}
              services={[
                "Security infrastructure design and management",
                "Vulnerability management",
                "Managed detection and response",
                "Compliance management",
              ]}
              desc={null}
            />
            <ServiceCard
              icon={"ListChecks"}
              title={"Security Assessment & Planning"}
              services={[
                "IT security consulting",
                "Comprehensive security assessments: e.g., to evaluate all aspects of medical device security",
                "Security testing of apps and IT infrastructures",
                "Stress testing: emulation of DDoS / DoS attacks",
              ]}
              desc={null}
            />
            <ServiceCard
              icon={"Tablet"}
              title={"Application Security"}
              services={[
                "Security code review",
                "Mobile device management and mobile application management",
                "Cloud security",
                "Web application security",
              ]}
              desc={null}
            />
            <ServiceCard
              icon={"Globe"}
              title={"Network Protection"}
              services={[
                "SIEM",
                "DDoS protection",
                "Email security",
                "Firewalls, IDS / IPS, DLP implementation and setting",
                "Antivirus protection",
              ]}
              desc={null}
            />
          </div>
        </div>

        {/* testimonials */}
        <div className="pt-10">
          <TestimonialSlider />
        </div>

        {/* Managed Security Services Section */}
        <div className="px-4 py-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 pb-5">
            Managed Security Services
          </h2>
          <h2 className="text-sm md:text-xl text-gray-500 pb-5">
            Cooperation with a competent managed security services provider
            (MSSP) enables businesses to enjoy mature security infrastructure
            and processes without heavy upfront investments.
          </h2>
          <div className="grid grid-cols-1 gap-6 mt-10">
            <div className="bg-gray-50 p-4 md:p-6 rounded-md shadow-sm flex items-start gap-4 md:gap-6">
              <div className="text-teal-600 text-3xl md:text-4xl">
                <Image src="/pattern.svg" alt="" width={60} height={60} />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                  Security Infrastructure Design & Management
                </h3>
                <p className="text-sm md:text-md text-gray-600">
                  We create your security infrastructure to ensure
                  well-rounded and cost-efficient protection tailored to your
                  IT landscape.
                </p>
              </div>
            </div>

            <div className="bg-gray-50 p-4 md:p-6 rounded-md shadow-sm flex items-start gap-4 md:gap-6">
              <div className="text-teal-600 text-3xl md:text-4xl">
                <Image
                  src="/integration-risks-1.svg"
                  alt=""
                  width={60}
                  height={60}
                />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                  Vulnerability Management
                </h3>
                <p className="text-sm md:text-md text-gray-600">
                  To keep your evolving IT environment reliably protected, we
                  continuously scan your networks, servers, databases and
                  applications for vulnerabilities. Also, we regularly review
                  your security policies and evaluate your staff’s cyber
                  resilience.
                </p>
              </div>
            </div>

            <div className="bg-gray-50 p-4 md:p-6 rounded-md shadow-sm flex items-start gap-4 md:gap-6">
              <div className="text-teal-600 text-3xl md:text-4xl">
                <Image src="/pattern.svg" alt="" width={60} height={60} />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                  Managed Detection & Response
                </h3>
                <p className="text-sm md:text-md text-gray-600">
                  To prevent dire consequences of a security breach, we offer
                  365/year security monitoring and log analysis. If the worst
                  comes to the worst, we ensure early threat detection and
                  rapid incident response.
                </p>
              </div>
            </div>

            <div className="bg-gray-50 p-4 md:p-6 rounded-md shadow-sm flex items-start gap-4 md:gap-6">
              <div className="text-teal-600 text-3xl md:text-4xl">
                <Image
                  src="/integration-risks-1.svg"
                  alt=""
                  width={60}
                  height={60}
                />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                  Compliance Management
                </h3>
                <p className="text-sm md:text-md text-gray-600">
                  We help you maintain and prove compliance with the security
                  standards and regulations that are mandatory for your
                  company or can add to your business’ reputation. We check
                  and improve your policies, procedures, software, and IT
                  infrastructure to prevent any deviations from the relevant
                  compliance requirements.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Security Assessment & Planning Section */}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 pb-5 pl-4 md:pl-10">
            Security Assessment & Planning
          </h2>
          <h2 className="pl-4 md:pl-10 text-lg md:text-xl text-gray-600 py-4">
            Edvenswa delivers full-scale security assessment and planning
            services for the components of IT infrastructures:
          </h2>
          <div className="px-4 md:px-10 pt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 text-sm md:text-md text-gray-500 pb-5">
            {/* Card 1 */}
            <div className="flex-1 border-2 border-gray-500 rounded-2xl p-4 md:p-6 shadow-md text-center">
              <h3 className="text-teal-500 font-semibold mb-2">
                Web, Mobile, Desktop Applications
              </h3>
            </div>
            {/* Card 2 */}
            <div className="flex-1 border-2 border-gray-500 rounded-2xl p-4 md:p-6 shadow-md text-center">
              <h3 className="text-teal-500 font-semibold mb-2">
                Network Services
              </h3>
            </div>

            {/* Card 3 */}
            <div className="flex-1 border-2 border-gray-500 rounded-2xl p-4 md:p-6 shadow-md text-center">
              <h3 className="text-teal-500 font-semibold mb-2">
                Remote Access Software
              </h3>
            </div>

            {/* Card 4 */}
            <div className="flex-1 border-2 border-gray-500 rounded-2xl p-4 md:p-6 shadow-md   text-center">
              <h3 className="text-teal-500 font-semibold mb-2">
                IoT Devices
              </h3>
            </div>
            {/* Card 5 */}
            <div className="flex-1 border-2 border-gray-500 rounded-2xl p-4 md:p-6 shadow-md text-center">
              <h3 className="text-teal-500 font-semibold mb-2">
                Employee Behaviour
              </h3>
            </div>

            {/* Card 6 */}
            <div className="flex-1 border-2 border-gray-500 rounded-2xl p-4 md:p-6 shadow-md text-center">
              <h3 className="text-teal-500 font-semibold mb-2">
                Client Side
              </h3>
            </div>
          </div>
        </div>

        {/* Information Security Consulting Section */}
        <div className="px-4 py-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-600  pb-5">
            We help our customers to identify their security risks and define
            the measures to mitigate the risks by offering our competencies in
            the areas listed below.
          </h2>
          <div className="grid grid-cols-1 gap-6 mt-10 px-4 md:px-10 ">
            {/* Card 1 */}
            <div className="bg-gray-50 p-4 md:p-6 rounded-md shadow-sm flex items-start gap-4 md:gap-6">
              <div className="text-teal-600 text-3xl md:text-4xl justify-center pr-5">
                <MessageSquare width={100} height={100} />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                  Information Security Consulting
                </h3>
                <p className="text-sm md:text-md text-gray-600">
                  Our experts help design and implement comprehensive security
                  programs or specific security policies and measures to
                  ensure efficient use of protective technology, employees’
                  cyber resilience, early threat detection, and prompt
                  incident response and recovery.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-gray-50 p-4 md:p-6 rounded-md shadow-sm flex items-start gap-4 md:gap-6">
              <div className="text-teal-600 text-3xl md:text-4xl pr-6">
                <Cog width={100} height={100} />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                  Security testing of IT infrastructures and its components
                </h3>
                <p className="text-sm md:text-md text-gray-600">
                  We uncover security loopholes in the components of our
                  customers’ IT environments. ScienceSoft’s security team
                  carefully checks the protection level of your IT
                  infrastructure and defines measures to reduce the number of
                  security weaknesses inside your network and apps.
                </p>
                <p className="text-sm md:text-md text-gray-600">
                  The complex of security testing services includes:
                </p>

                <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2 underline">
                  Infrastructure Security Audit
                </h3>
                <div className="w-full text-left space-y-4">
                  {[
                    "Security policies and procedures.",
                    "Security monitoring tools.",
                    "Physical access control.",
                    "Configuration management.",
                    "Version control.",
                  ].map((text, index) => (
                    <div key={index} className="flex items-start">
                      <div className="flex-shrink-0 w-5 h-5 mt-1 mr-3">
                        <div className="w-3 h-3 bg-teal-500 rounded-sm"></div>{" "}
                        {/* Use 'rounded-full' for circle */}
                      </div>
                      <p className="text-gray-700 text-sm">{text}</p>
                    </div>
                  ))}
                </div>

                <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2 underline">
                  Compliance Assessment
                </h3>
                <p className="text-sm md:text-md text-gray-600">
                  Our security engineers perform automated and manual scanning
                  of your IT environment and its elements to ensure your
                  compliance with PCI DSS, HIPAA, NYDFS, and other regulations
                  and standards. On the basis of the testing results, the
                  security team provides you with a detailed attestation
                  letter.{" "}
                </p>

                <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2 underline">
                  Vulnerability Assessment
                </h3>
                <p className="text-sm md:text-md text-gray-600">
                  Edvenswa performs automated and manual security evaluation
                  to detect vulnerabilities in their customers’ IT
                  infrastructures. Our security testing team identifies,
                  quantifies, and ranks network security weaknesses. Based on
                  the assessment results, we give our customers
                  recommendations to help them to eliminate security risks.
                </p>

                <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2 underline">
                  Penetration Testing
                </h3>
                <p className="text-sm md:text-md text-gray-600">
                  Edvenswa’s security testing team pinpoints system
                  vulnerabilities, validates existing security measures, and
                  provides a detailed remediation roadmap. Equipped with the
                  special tools and industry-specific test scenarios, the team
                  performs penetration testing according to one of the three
                  approaches:
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-gray-50 p-4 md:p-6 rounded-md shadow-sm flex items-start gap-4 md:gap-6">
              <div className="text-teal-600 text-3xl md:text-4xl justify-center">
                <Gauge width={100} height={100} />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                  Stress testing: Emulation of DDoS / DoS Attacks
                </h3>
                <p className="text-sm md:text-md text-gray-600">
                  Edvenswa’s security testing team evaluates the stability of
                  your infrastructure and its components by testing it beyond
                  normal operational capacity with the use of special tools
                  such as Siege and Apache JMeter. We apply our expertise to
                  emulate denial of service (DoS) or distributed denial of
                  service (DDoS) attacks against your network or applications
                  to:
                </p>
                <div className="space-y-4 mt-2">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 mt-1 mr-3">
                      <div className="w-3 h-3 bg-teal-500 rounded-sm"></div>
                    </div>
                    <p className="text-gray-600">
                      Determine whether the robustness of software or hardware
                      is satisfactory under stress conditions (e.g., heavy
                      network traffic, process loading).
                    </p>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 mt-1 mr-3">
                      <div className="w-3 h-3 bg-teal-500 rounded-sm"></div>
                    </div>
                    <p className="text-gray-600">
                      Identify potential errors that can occur in case of
                      system overloading.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Application Security Section */}
        <div className="px-4 py-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 pb-5">
            Application Security
          </h2>
          <h2 className="text-sm md:text-xl text-gray-500 pb-5">
            Poorly coded and insufficiently protected applications can put a
            company at risk and result in data breaches.
          </h2>
          <div className="grid grid-cols-1 gap-6 mt-10">
            <div className="bg-gray-50 p-4 md:p-6 rounded-md shadow-sm flex items-start gap-4 md:gap-6">
              <div className="text-teal-600 text-3xl md:text-4xl justify-center pr-5">
                <CodeXml width={60} height={60} />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                  Security Code Review
                </h3>
                <p className="text-sm md:text-md text-gray-600">
                  Each programming language has its quirks that may cause
                  security flaws during the development phase.
                </p>
              </div>
            </div>

            <div className="bg-gray-50 p-4 md:p-6 rounded-md shadow-sm flex items-start gap-4 md:gap-6">
              <div className="text-teal-600 text-3xl md:text-4xl justify-center pr-5">
                <Smartphone width={60} height={60} />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                  Mobile Device Management & Mobile Application Management
                </h3>
                <p className="text-sm md:text-md text-gray-600">
                  With the proliferation of mobile devices, mobile
                  applications and programs used within corporate networks,
                  enterprises face the need to manage and secure their usage.
                  Edvenswa offers their expertise in applying the appropriate
                  device management policies and implementing control measures
                  to the installation of new mobile apps.
                </p>
              </div>
            </div>

            <div className="bg-gray-50 p-4 md:p-6 rounded-md shadow-sm flex items-start gap-4 md:gap-6">
              <div className="text-teal-600 text-3xl md:text-4xl justify-center pr-5">
                <Cloudy width={60} height={60} />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                  Cloud Security
                </h3>
                <p className="text-sm md:text-md text-gray-600">
                  Edvenswa helps their customers to secure their cloud
                  solutions. Being a Gold Microsoft Business Partner, we have
                  the necessary experience to tune special security
                  components, such as Azure Security Center, allowing security
                  management and threat protection across cloud workloads.
                </p>
              </div>
            </div>

            <div className="bg-gray-50 p-4 md:p-6 rounded-md shadow-sm flex items-start gap-4 md:gap-6">
              <div className="text-teal-600 text-3xl md:text-4xl justify-center pr-5">
                <Globe width={60} height={60} />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                  Web Application Security
                </h3>
                <p className="text-sm md:text-md text-gray-600 mb-4">
                  Edvenswa’s security experts ensure proper protection of a
                  website, a web app, or web services.
                </p>

                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 mt-1 mr-3">
                      <div className="w-3 h-3 bg-teal-500 rounded-sm"></div>
                    </div>
                    <p className="text-gray-600">
                      Our security testing team carries out vulnerability
                      assessment to check whether the proper encryption,
                      authentication and other security measures are applied
                      in a web app, a web service or a website.
                    </p>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 mt-1 mr-3">
                      <div className="w-3 h-3 bg-teal-500 rounded-sm"></div>
                    </div>
                    <p className="text-gray-600">
                      Upon the evaluation results, our security engineers
                      provide customers with valuable recommendations on how
                      to improve the protection level of their web solutions.
                    </p>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 mt-1 mr-3">
                      <div className="w-3 h-3 bg-teal-500 rounded-sm"></div>
                    </div>
                    <p className="text-gray-600">
                      We offer penetration testing services (as a one-time or
                      a regular service) to provide customers with the
                      detailed information on real security threats they may
                      face and identify the most critical security weaknesses
                      to let our customers prioritize remediation measures and
                      apply necessary security patches.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Network Protection Section */}
        <div className="px-4 py-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800  pb-5 pl-4 md:pl-10">
            Network Protection
          </h2>
          <h2 className="text-sm md:text-xl text-gray-500  pb-5 pl-4 md:pl-10">
            By increasing corporate network security specifically, you may
            decrease the risk of becoming the victim of privacy spoofing,
            identity or company’s proprietary information theft,
            Man-in-the-Middle and DDoS attacks.
          </h2>
          <h2 className="text-sm md:text-xl text-gray-500  pb-5 pl-4 md:pl-10">
            We apply multiple defense layers to protect your corporate network
            and the sensitive data stored within it. ScienceSoft’s security
            engineers know various ways to keep your proprietary information
            safe and reduce the probability that you will have to experience
            successful attack attempts against your network.
          </h2>

          <div className="grid grid-cols-1 gap-6 mt-10 px-4 md:px-10 ">
            {/* Card 1 */}
            <div className="bg-gray-50 p-4 md:p-6 rounded-md shadow-sm flex items-start gap-4 md:gap-6">
              <div className="text-teal-600 text-3xl md:text-4xl justify-center pr-5">
                <Monitor width={100} height={100} />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                  SIEM
                </h3>
                <p className="text-sm md:text-md text-gray-600">
                  Edvenswa’s security engineers offer their knowledge of IBM
                  Security QRadar to provide you with a 360-degree view of
                  your IT environment and obtain accurate analytical data on
                  security events in real time with a QRadar-based SIEM
                  solution.
                </p>
                <p className="text-sm md:text-md text-gray-600 mt-4">
                  We deliver a full range of QRadar-related services.
                </p>
                <div className="space-y-4 mt-4">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 mt-1 mr-3">
                      <div className="w-3 h-3 bg-teal-500 rounded-sm"></div>
                    </div>
                    <p className="text-gray-600">
                      QRadar consulting services. We help you to develop a
                      relevant strategy to integrate QRadar smoothly into your
                      corporate IT landscape.
                    </p>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 mt-1 mr-3">
                      <div className="w-3 h-3 bg-teal-500 rounded-sm"></div>
                    </div>
                    <p className="text-gray-600">
                      QRadar deployment architecture design. We draw up your
                      QRadar’s technical design in accordance with
                      collaboratively pre-set system requirements and make
                      QRadar an integral part of your security network.
                    </p>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 mt-1 mr-3">
                      <div className="w-3 h-3 bg-teal-500 rounded-sm"></div>
                    </div>
                    <p className="text-gray-600">
                      QRadar deployment. We deploy QRadar to enable proper
                      functioning of its modules and the platform’s high
                      performance and scalability.
                    </p>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 mt-1 mr-3">
                      <div className="w-3 h-3 bg-teal-500 rounded-sm"></div>
                    </div>
                    <p className="text-gray-600">
                      QRadar fine-tuning. We connect log sources to QRadar,
                      normalize data flowing to it, configure its modules to
                      process events from multiple network objects, develop
                      custom correlation rules to let QRadar reveal complex
                      attacks and detect security offenses properly.
                    </p>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 mt-1 mr-3">
                      <div className="w-3 h-3 bg-teal-500 rounded-sm"></div>
                    </div>
                    <p className="text-gray-600">
                      Migration to QRadar. We shift your SIEM solution that
                      fails to meet the security requirements to QRadar so
                      that the platform helps you to identify occurring
                      threats and respond to them properly.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-gray-50 p-4 md:p-6 rounded-md shadow-sm flex items-start gap-4 md:gap-6">
              <div className="text-teal-600 text-3xl md:text-4xl justify-center pr-5">
                <Mail width={100} height={100} />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">
                  Email Security
                </h3>

                <p className="text-sm md:text-md text-gray-600 mb-4">
                  We can help our customers to keep their corporate
                  information safe in email communication and secure from
                  unauthorized access, loss, etc. Edvenswa’s security experts
                  will protect your network from phishing, spamming, malware,
                  and other attacks against email services. Having worked with
                  the solutions offered by major vendors, such as FortiGate
                  and Cisco, we’ve gained the required experience to:
                </p>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 mt-1 mr-3">
                      <div className="w-3 h-3 bg-teal-500 rounded-sm"></div>
                    </div>
                    <p className="text-gray-600">
                      Integrate an email security solution you choose into
                      your company’s infrastructure to ensure its smooth
                      operation.
                    </p>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 mt-1 mr-3">
                      <div className="w-3 h-3 bg-teal-500 rounded-sm"></div>
                    </div>
                    <p className="text-gray-600">
                      Perform the tuning of the chosen email security service
                      to prevent your sensitive corporate data from being lost
                      or (un)intentionally shared via email by your employees.
                    </p>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 mt-1 mr-3">
                      <div className="w-3 h-3 bg-teal-500 rounded-sm"></div>
                    </div>
                    <p className="text-gray-600">
                      Configure your email security solution properly to
                      reduce the probability your company will face email
                      security threats.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-gray-50 p-4 md:p-6 rounded-md shadow-sm flex items-start gap-4 md:gap-6">
              <div className="text-teal-600 text-3xl md:text-4xl justify-center pr-5">
                <ShieldHalf width={100} height={100} />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">
                  DDoS Protection
                </h3>

                <p className="text-sm md:text-md text-gray-600 mt-4 mb-4">
                  In case a company decides on applying a special online
                  solution, such as CloudFlare, to protect their network
                  against DDoS attacks, Edvenswa has the security experts with
                  the skills in implementing and configuring such solutions
                  properly. Our security engineers set them up to:
                </p>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 mt-1 mr-3">
                      <div className="w-3 h-3 bg-teal-500 rounded-sm"></div>
                    </div>
                    <p className="text-gray-600">
                      Prevent disruptions inside your network occurring due to
                      anomalous amounts of malicious traffic.
                    </p>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 mt-1 mr-3">
                      <div className="w-3 h-3 bg-teal-500 rounded-sm"></div>
                    </div>
                    <p className="text-gray-600">
                      Keep the components of your IT environment in a high
                      availability state.
                    </p>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 mt-1 mr-3">
                      <div className="w-3 h-3 bg-teal-500 rounded-sm"></div>
                    </div>
                    <p className="text-gray-600">
                      Analyze cyberattacks quickly in case they occur and let
                      you adjust the security policies applied inside the
                      corporate network to avoid such cyberattacks in the
                      future.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-gray-50 p-4 md:p-6 rounded-md shadow-sm flex items-start gap-4 md:gap-6">
              <div className="text-teal-600 text-3xl md:text-4xl justify-center pr-5">
                <Flame width={100} height={100} />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">
                  Firewalls, IDS / IPS, DLP Implementation & Setting
                </h3>

                <p className="text-sm md:text-md text-gray-600 mt-4 mb-4">
                  Edvenswa’s security team implements and sets the security
                  rules of special solutions to control incoming network
                  traffic, scan it to detect and block potential attacks. We
                  offer you the following cybersecurity measures to apply:
                </p>
                <div className="space-y-4 mt-4">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 mt-1 mr-3">
                      <div className="w-3 h-3 bg-teal-500 rounded-sm"></div>
                    </div>
                    <p className="text-gray-600">
                      Hardware or software firewall protection to avoid
                      identity theft, malware, online fraud, and other common
                      cyberthreats that may come from the internet.
                    </p>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 mt-1 mr-3">
                      <div className="w-3 h-3 bg-teal-500 rounded-sm"></div>
                    </div>
                    <p className="text-gray-600">
                      An intrusion detection system (IDS) to promptly warn
                      your system administrators on suspicious activities
                      inside your network, and an intrusion prevention system
                      (IPS) to block the attacks before they turn into serious
                      security issues.
                    </p>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 mt-1 mr-3">
                      <div className="w-3 h-3 bg-teal-500 rounded-sm"></div>
                    </div>
                    <p className="text-gray-600">
                      A data loss prevention (DLP) system to prevent critical
                      corporate information from coming outside your network
                      due to the users’ reckless behavior.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-gray-50 p-4 md:p-6 rounded-md shadow-sm flex items-start gap-4 md:gap-6">
              <div className="text-teal-600 text-3xl md:text-4xl justify-center pr-5">
                <ShieldPlus width={100} height={100} />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">
                  Antivirus Protection
                </h3>
                <p className="text-sm md:text-md text-gray-600 mt-4 mb-4">
                  Edvenswa’’s security engineers configure antivirus protection to:
                </p>
                <div className="space-y-4 mt-4">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 mt-1 mr-3">
                      <div className="w-3 h-3 bg-teal-500 rounded-sm"></div>
                    </div>
                    <p className="text-gray-600">
                      Improve the security of the network from viruses,
                      spyware, and other types of malicious software coming
                      from the internet or external drives.
                    </p>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 mt-1 mr-3">
                      <div className="w-3 h-3 bg-teal-500 rounded-sm"></div>
                    </div>
                    <p className="text-gray-600">
                      Increase the protection of your network against phishing
                      and spoofing internet attacks that aim at stealing your
                      sensitive data.
                    </p>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 mt-1 mr-3">
                      <div className="w-3 h-3 bg-teal-500 rounded-sm"></div>
                    </div>
                    <p className="text-gray-600">
                      Provide your system administrators with advanced control
                      over any web activities happening across your network to
                      prevent various types of cyberthreats from affecting the
                      security of your corporate data.
                    </p>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 mt-1 mr-3">
                      <div className="w-3 h-3 bg-teal-500 rounded-sm"></div>
                    </div>
                    <p className="text-gray-600">
                      Remove potentially harmful software and threats, thus
                      blocking their way further inside your network.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </section>
  );
}