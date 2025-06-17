"use client"
import React from 'react';
import Link from 'next/link';
import NavigationMenu from '@/components/NavigationMenu';
import Footer from '@/components/Footer';
import {ImageServiceCard} from '@/components/CardWithImage';
import TestingTypesAccordion from '@/components/ExpandableSections';
import CooperationModelsAccordion from '@/components/Cooperation_Models';
import Records from '@/components/ExpandableSectionReusable';
import { CircleCheck } from 'lucide-react';
import Image from 'next/image';
import ContactForm from '@/components/ContactForm';
import {ServiceCard} from '@/components/Card';
import {useState, useEffect} from 'react';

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

export default function Business() {
    return (
        <section>
            <NavigationMenu />
            <div>
            <div className="relative w-full h-[60vh] md:h-screen bg-gradient-to-b from-[#52B7B7] to-white border-b-2 border-gray-200">
                <div className="w-full md:w-[38%] pt-20 px-4 md:pl-8">
                    <p className="text-3xl md:text-5xl font-bold">IT Infrastructure Services​</p>
                    <p className="pt-5 text-sm md:text-lg font-normal">Enable consistent growth and competitiveness via IT​</p>
                    <p className="pt-8 pb-8 text-xs md:text-md font-normal text-teal">
                        IT infrastructure services include round-the-clock monitoring, proactive and emergency troubleshooting, and optimization of servers, databases, applications, development environments, and more. 
                        All this you can find with Edvenswa: for 13 years, we help businesses have their IT infrastructures in the finest state – highly available, fast, resilient, sustainable, and cost-efficient.
                    </p>
                    <Link href="/contact-us" className="inline-block bg-teal-500 text-white px-4 py-2 rounded text-sm md:text-base">
                        Get in touch
                    </Link>
                </div>
            </div>

            <div>
                <h2 className="text-gray-800 text-2xl md:text-3xl font-bold pt-10 pb-5 px-4 uppercase tracking-wider">
                    Why Edvenswa Is Your Best Choice
                </h2>
                <LogoSlider />
                <div className="px-4 py-5">
                    <div className="pl-4 md:pl-6 pt-6 flex items-start gap-4 text-sm md:text-md font-medium text-gray-500">
                        <CircleCheck className="text-teal-500 flex-shrink-0 w-6 h-6" />
                        <p>34 years in the IT industry and 13 years of experience in ITSM.</p>
                    </div>
                    <div className="pl-4 md:pl-6 pt-2 flex items-start gap-4 text-sm md:text-md font-medium text-gray-500">
                        <CircleCheck className="text-teal-500 flex-shrink-0 w-6 h-6" />
                        <p>
                            An expert IT team holding a range of certificates, among which are AWS Certified Solution Architect, Red Hat Certified System Administrator (RHCSA), Microsoft Certified Professional (MCP), AWS Certified SysOps Administrator (SOA).
                        </p>
                    </div>

                    <div className="pl-4 md:pl-6 pt-2 flex items-start gap-4 text-sm md:text-md font-medium text-gray-500">
                        <CircleCheck className="text-teal-500 mt-1 w-6 h-6 flex-shrink-0" />
                        <p>
                        Ability to bring excellence and innovation to each project, as proved by the prestigious Global Outsourcing 100 listing.
                        </p>
                    </div>

                    <div className="pl-4 md:pl-6 pt-2 flex items-start gap-4 text-sm md:text-md font-medium text-gray-500">
                        <CircleCheck className="text-teal-500 mt-1 w-6 h-6 flex-shrink-0" />
                        <p>
                        Having industry-wide experience - healthcare, retail, manufacturing, financial services, marketing and advertising, etc. - we apply personal approach to each customer.
                        </p>
                    </div>

                    <div className="pl-4 md:pl-6 pt-2 flex items-start gap-4 text-sm md:text-md font-medium text-gray-500">
                        <CircleCheck className="text-teal-500 mt-1 w-6 h-6 flex-shrink-0" />
                        <p>
                        Ensuring pricing transparency and SLA flexibility. We are quick to provide a custom quote upon request.
                        </p>
                    </div>

                    <div className="pl-4 md:pl-6 pt-2 flex items-start gap-4 text-sm md:text-md font-medium text-gray-500">
                        <CircleCheck className="text-teal-500 mt-1 w-6 h-6 flex-shrink-0" />
                        <p>
                        Mature quality management system testified with ISO 9001 certification to ensure value-driven service delivery.
                        </p>
                    </div>

                    <div className="pl-4 md:pl-6 pt-2 flex items-start gap-4 text-sm md:text-md font-medium text-gray-500">
                        <CircleCheck className="text-teal-500 mt-1 w-6 h-6 flex-shrink-0" />
                        <p>
                        ISO 27001-certified information security management system to assure the rock-solid safety of the customers&apos; data we access.
                        </p>
                    </div>
                </div>
            </div>

            <div className="px-4 py-6">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 pb-5">IT Infrastructure Components Edvenswa Covers</h2>
                <h2 className="text-sm md:text-xl text-gray-500 pb-5">
                    Edvenswa team professionally handles modern enterprise IT infrastructures – massive, complex, and heterogeneous. We take care of all your IT components within a range of services from daily monitoring and management to long-term optimization and evolution.
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-16 mt-10">
                    <ServiceCard
                        icon={"Microchip"}
                        title={"Hardware"}
                        services={["Desktops", "Laptops", "Mobile devices", "Tablets", "IoT Devices"]}
                        desc={null}
                    />
                    <ServiceCard
                        icon={"Star"}
                        title={"Software & System Integrations"}
                        services={["Custom and off-the-shelf applications",
                            "Custom and OOTB ESBs/message brokers"]}
                        desc={null}
                    />
                    <ServiceCard
                        icon={"Globe"}
                        title={"Networks"}
                        services={["Switches", "Routers", "Wireless Access Points", "Modems", "Hub", "Servers"]}
                        desc={null}
                    />
                    <ServiceCard
                        icon={"Database"}
                        title={"Data Storage (cloud-based and on-premises)"}
                        services={["Databases", "Data Warehouses", "Data Lakes"]}
                        desc={null}
                    />
                    <ServiceCard
                        icon={"UserRoundCheck"}
                        title={"Security Tools"}
                        services={["Firewalls", "SIEM", "IAM", "Network Security Monitoring Tools", "Antivirus"]}
                        desc={null}
                    />
                    <ServiceCard
                        icon={"Star"}
                        title={"Software Development Infrastructures"}
                        services={["Development & Testing Environments", "CI/CD Pipelines", "Containerization Tools", "Dependency Management Systems"]}
                        desc={null}
                    />
                </div>
            </div>

            <div className="px-4 py-6">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 pb-5">IT Infrastructure Services Edvenswa Delivers</h2>
                <h2 className="text-sm md:text-xl text-gray-500 pb-5">
                    We are ready to provide our customers with any set of service components to form an ideal service scope for them.
                </h2>
                <h2 className="text-lg md:text-2xl font-bold text-gray-800 pb-5">1. Enterprise-wide Infrastructure Services</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-16 mt-10">
                    {/* Card 1 */}
                    <div className="bg-gray-50 p-4 md:p-6 rounded-md shadow-sm flex items-start gap-4 md:gap-6">
                        <div className="text-teal-600 text-3xl md:text-4xl">
                            <Image src="/business-specificity-half-solid.svg" alt="" width={60} height={60} />
                        </div>
                        <div>
                            <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                                Select an integration pattern that meets both current needs and future strategies
                            </h3>
                            <p className="text-sm md:text-md text-gray-600">
                                We have a proven track record in diverse integration approaches — including point-to-point, service-oriented architecture (SOA), enterprise service bus (ESB), and shared databases (for specific cases). Our solutions are tailored to maximize your business outcomes.
                            </p>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-gray-50 p-4 md:p-6 rounded-md shadow-sm flex items-start gap-4 md:gap-6">
                        <div className="text-teal-600 text-3xl md:text-4xl">
                            <Image src="/integration-risks-1.svg" alt=""  width={60} height={60}/>
                        </div>
                        <div>
                            <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                                Address specific integration risks proactively
                            </h3>
                            <p className="text-sm md:text-md text-gray-600">
                                We ensure that the integrated system delivers optimal performance in terms of response time, security, and data quality.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="px-4 py-6">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 pb-5">2. Cloud Infrastructure Services</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-16 mt-10">
                    {/* Card 1 */}
                    <div className="bg-gray-50 p-4 md:p-6 rounded-md shadow-sm flex items-start gap-4 md:gap-6">
                        <div className="text-teal-600 text-3xl md:text-4xl">
                            <Image src="/pattern.svg" alt="" width={60} height={60}/>
                        </div>
                        <div>
                            <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                                Select an integration pattern that meets both current needs and future strategies
                            </h3>
                            <p className="text-sm md:text-md text-gray-600">
                                We have a proven track record in diverse integration approaches — including point-to-point, service-oriented architecture (SOA), enterprise service bus (ESB), and shared databases (for specific cases). Our solutions are tailored to maximize your business outcomes.
                            </p>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-gray-50 p-4 md:p-6 rounded-md shadow-sm flex items-start gap-4 md:gap-6">
                        <div className="text-teal-600 text-3xl md:text-4xl">
                            <Image src="/integration-risks-1.svg" alt=""  width={60} height={60}/>
                        </div>
                        <div>
                            <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                                Address specific integration risks proactively
                            </h3>
                            <p className="text-sm md:text-md text-gray-600">
                                We ensure that the integrated system delivers optimal performance in terms of response time, security, and data quality.
                            </p>
                        </div>
                    </div>

                    {/* Card 1 */}
                    <div className="bg-gray-50 p-4 md:p-6 rounded-md shadow-sm flex items-start gap-4 md:gap-6">
                        <div className="text-teal-600 text-3xl md:text-4xl">
                            <Image src="/pattern.svg" alt="" width={60} height={60}/>
                        </div>
                        <div>
                            <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                                Select an integration pattern that meets both current needs and future strategies
                            </h3>
                            <p className="text-sm md:text-md text-gray-600">
                                We have a proven track record in diverse integration approaches — including point-to-point, service-oriented architecture (SOA), enterprise service bus (ESB), and shared databases (for specific cases). Our solutions are tailored to maximize your business outcomes.
                            </p>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-gray-50 p-4 md:p-6 rounded-md shadow-sm flex items-start gap-4 md:gap-6">
                        <div className="text-teal-600 text-3xl md:text-4xl">
                            <Image src="/integration-risks-1.svg" alt=""  width={60} height={60}/>
                        </div>
                        <div>
                            <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                                Address specific integration risks proactively
                            </h3>
                            <p className="text-sm md:text-md text-gray-600">
                                We ensure that the integrated system delivers optimal performance in terms of response time, security, and data quality.
                            </p>
                        </div>
                    </div>
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-8 pt-10">3. Other Services You May Be Interested In</h2>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-16 mt-10'>
                    <ServiceCard
                        icon={"ShoppingCart"}
                        title={"Ecommerce Website Design"}
                        services={["Fresh and elegant ecommerce design to drive your store’s customer lifetime value and facilitate up/cross selling."]}
                        desc={null}
                    />
                    <ServiceCard
                        icon={"Users"}
                        title={"B2C Website / Portal Design"}
                        services={["Customer-centric design that makes for higher dwell time and a lower user error rate as well as enhances user engagement."]}
                        desc={null}
                    />
                    <ServiceCard
                        icon={"Handshake"}
                        title={"B2B Website / Portal Design"}
                        services={["Industry-specific design to increase the frequency of email subscriptions, pre-registrations for future services, and quote/demo requests."]}
                        desc={null}
                    />
                </div>
            </div>

            <div className='px-4 py-6'>
                <h2 className="text-3xl font-bold text-gray-800 pt-10">
                Technology We Works With
                </h2>

                <p className="px-6 pt-4 px-8 py-3 rounded-lg font-semibold transition-colors">
                    <span className="bg-gray-800 text-white px-2 py-1 rounded">WEB</span>
                </p>
                <img className="px-6 pt-4" src="/logos/web.png" alt="technologies" />
                <p className="px-6 pt-4 px-8 py-3 rounded-lg font-semibold transition-colors">
                    <span className="bg-gray-800 text-white px-2 py-1 rounded">Mobile</span>
                </p>
                <img className="px-6 pt-4" src="/logos/mobile.png" alt="Mobile" />
                <p className="px-6 pt-4 px-8 py-3 rounded-lg font-semibold transition-colors">
                    <span className="bg-gray-800 text-white px-2 py-1 rounded">Desktop</span>
                </p>
                <img className="px-6 pt-4" src="/logos/Desktop.png" alt="Mobile" />

                <p className="px-6 pt-4 px-8 py-3 rounded-lg font-semibold transition-colors">
                    <span className="bg-gray-800 text-white px-2 py-1 rounded">Platforms</span>
                </p>
                <img className="px-6 pt-4" src="/logos/platform.png" alt="Mobile" />

                <p className="px-6 pt-4 px-8 py-3 rounded-lg font-semibold transition-colors">
                    <span className="bg-gray-800 text-white px-2 py-1 rounded">Relational Databases / Data Storages</span>
                </p>
                <img className="px-6 pt-4" src="/logos/DB.png" alt="Mobile" />

                <p className="px-6 pt-4 px-8 py-3 rounded-lg font-semibold transition-colors">
                    <span className="bg-gray-800 text-white px-2 py-1 rounded">Big Data</span>
                </p>
                <img className="px-6 pt-4" src="/logos/BigData.png" alt="Mobile" />

                <p className="px-6 pt-4 px-8 py-3 rounded-lg font-semibold transition-colors">
                    <span className="bg-gray-800 text-white px-2 py-1 rounded">Machine Learning</span>
                </p>
                <img className="px-6 pt-4" src="/logos/MeachineLearning.png" alt="Mobile" />

                <p className="px-6 pt-4 px-8 py-3 rounded-lg font-semibold transition-colors">
                    <span className="bg-gray-800 text-white px-2 py-1 rounded">DevOps</span>
                </p>
                <img className="px-6 pt-4" src="/logos/Devops.png" alt="Mobile" />

                <p className="px-6 pt-4 px-8 py-3 rounded-lg font-semibold transition-colors">
                    <span className="bg-gray-800 text-white px-2 py-1 rounded">Test Automation Tools</span>
                </p>
                <img className="px-6 pt-4" src="/logos/Automation.png" alt="Mobile" />

                <p className="px-6 pt-4 px-8 py-3 rounded-lg font-semibold transition-colors">
                    <span className="bg-gray-800 text-white px-2 py-1 rounded">Clouds</span>
                </p>
                <img className="px-6 pt-4" src="/logos/cloud.png" alt="Mobile" />

            </div>

            <Footer />
            </div>
        </section>
    );
}

