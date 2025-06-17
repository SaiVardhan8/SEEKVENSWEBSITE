"use client"
import React from 'react';
import Link from 'next/link';
import NavigationMenu from '@/components/NavigationMenu';
import Footer from '@/components/Footer';
import Records from '@/components/ExpandableSectionReusable';
import Image from 'next/image';
import {ServiceCard} from '@/components/Card';
import { useEffect, useState } from 'react';


const LogoSliderTwo = () => {
    const logos = [
      { src: "/dhl-3.svg", alt: "Logo 1" },
      { src: "/Jolie.svg", alt: "Logo 2" },
      { src: "/Sodexo_logo.svg", alt: "Logo 3" },
      { src: "/Scuola_Logo_OnlyTop.svg", alt: "Logo 4" },
      { src: "/Microsoft_logo_2012.svg", alt: "Logo 5" },
    ];
  
    const [startIndex, setStartIndex] = useState(0);
    const visibleCount = 5;
  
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

  const testingTypes = [
    {
      id: 0,
      title: "We Use Modern Technologies & Approaches",
      content: ["We eagerly utilize and constantly develop our competencies in IoT, big data, machine learning, AI, image analysis, AR, DevOps/Continuous Delivery (CD), and don’t shun proven and long-trusted techs."]
    },
    {
      id: 1,
      title: "We Know How To Deal With Complex enterprise IT Landscapes",
      content: ["For 33 years, we’ve been accumulating the experience from multiple projects and learned the tricks to tame the systems of various nature and architectural patterns."]
    },
    {
      id: 2,
      title: "We Are Flexible In Terms of Co-operation",
      content: ["We are ready to cooperate with third-party vendors and together deliver business value to the customers. If the customer’s needs and priorities change, we can adjust the responsibility scope on the go and adapt service timelines to the new context."]
    },
    {
        id: 3,
        title: "We Focus on TCO of The Solutions We Deliver & Manage",
        content: ["We analyze how to optimize operational, maintenance, and other costs during a solution’s life cycle."]
    },
    {
        id: 4,
        title: "We've Established Reliable, Disciplined Processes",
        content: ["We have ISO 9001 certified quality management, ISO 27001 certified information security management, ISO 13485 certified quality management for medical devices and Software as a Medical Device and more."]
    },

  ];
export default function Business() {
    return (
        <section>
            <NavigationMenu />
            <div>
            <div className="relative w-full h-[60vh] md:h-screen bg-gradient-to-b from-[#52B7B7] to-white border-b-2 border-gray-200">
                <div className="w-full md:w-[38%] pt-10 px-4 md:pl-8">
                    <p className="text-3xl md:text-5xl font-bold">Information Technology Consulting​</p>
                    <p className="pt-5 text-sm md:text-lg font-normal">Get Your Business and IT Strategies Aligned</p>
                    <p className="pt-8 pb-8 text-xs md:text-md font-normal text-teal">
                        Information technology (IT) consulting services help improve the performance, scalability and competitiveness of your company through right technology enablement and usage. In IT since 2008, Edvenswa can expertly guide your IT and digital transformation initiatives from strategy to implementation.
                    </p>
                    <Link href="/contact-us" className="inline-block bg-teal-500 text-white px-4 py-2 rounded text-sm md:text-base">
                        Get in touch
                    </Link>
                </div>
            </div>

            {/* Service Card Section */}
            <div className="px-4 pb-10">
                <h2 className="text-3xl md:text-5xl font-bold text-gray-800 pb-5 pt-10">Here We Are – Mature, Ardent, Curious</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-10">
                    <ServiceCard
                        icon={"CircleCheck"}
                        title={"Driven to Innovate"}
                        services={["Well-experienced in time-proved programming techs, we don’t pass by fresh trends and developments. Now, we create IT strategies with an eye on smart connected devices and ecosystems, decentralized ledgers and P2P transactions, smart automation brought by artificial intelligence."]                        }
                        desc={null}
                    />
                    <ServiceCard
                        icon={"CircleCheck"}
                        title={"Owning Unmatched Experience"}
                        services={["Our international network of IT consultants, solution architects, tech teams, data and security engineers makes it all a breeze – from problem identification to solution implementation. We’ll be there all the journey long, and make sure you don’t give up halfway."]}
                        desc={null}
                    />
                    <ServiceCard
                        icon={"CircleCheck"}
                        title={"Proud of our 3,600+ Success Stories"}
                        services={["Our portfolio holds advisory, software implementation, and digital transformation projects. We expertly manage the regulatory and compliance requirements of 30+ industries."]}
                        desc={null}
                    />
                    <ServiceCard
                        icon={"CircleCheck"}
                        title={"Focused On Service Quality & Security"}
                        services={["A quality-first approach is rooted in our mindset and reflected in our processes. We apply layered security controls to safeguard our and our clients’ IT infrastructure and business data. Our quality management and security program are based on ISO 9001 and 27001 respectively."]}
                        desc={null}
                    />
                </div>
            </div>

            {/* Second Section */}
            <div className="px-4 pb-6 my-10">
                <div className="pl-4 md:pl-10 pt-4">
                    <h2 className="inline-block uppercase tracking-wider text-gray-800 font-semibold bg-gray-200 px-2">Trusted By Leaders</h2>
                </div>
                <LogoSliderTwo />
            </div>

            {/* Fourth Section */}
            <div className="px-4 pb-10">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 pb-5 pt-10 px-4">Reimagine Your Business Processes for a Digital World</h2>
                <h2 className="text-sm md:text-xl text-gray-500 pb-5 pt-2 px-4">
                    If you feel that your enterprise operations can run faster and deliver better results, you are probably right. We will transform your business areas of cross-departmental importance via smart automation and analytics.
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10">
                    <ServiceCard
                        icon={"Settings"}
                        title={"ERP"}
                        services={["Creating an integrated system for all business management functions."]                        }
                        desc={null}
                    />
                    <ServiceCard
                        icon={"Truck"}
                        title={"Supply Chain Management"}
                        services={["Setting up controllable product flows and demand-driven supply planning."]}
                        desc={null}
                    />
                    <ServiceCard
                        icon={"CircleDollarSign"}
                        title={"Financial Management"}
                        services={["Bringing accuracy and time-efficiency to the management of financial processes."]}
                        desc={null}
                    />
                    <ServiceCard
                        icon={"RefreshCw"}
                        title={"Operations Management"}
                        services={["Creating a digital environment to oversee operational workflows."]                        }
                        desc={null}
                    />
                    <ServiceCard
                        icon={"Box"}
                        title={"Asset Management"}
                        services={["Enabling effective planning and utilization of enterprise assets."]}
                        desc={null}
                    />
                    <ServiceCard
                        icon={"UserCheck"}
                        title={"CRM"}
                        services={["Putting together tools to build personalized customer experience."]}
                        desc={null}
                    />
                    <ServiceCard
                        icon={"Users"}
                        title={"HR Management"}
                        services={["Facilitating daily HR administration and enabling employee self-service."]}
                        desc={null}
                    />
                    <ServiceCard
                        icon={"ChartColumn"}
                        title={"Business Intelligence"}
                        services={["Operationalizing enterprise data for business decision-making."] }
                        desc={null}
                    />
                </div>
            </div>

            <div className="pl-0">
                <Records
                    title="Edvenswa's Concept of Application Services"
                    items={testingTypes}
                    defaultExpandedId={1}
                />
            </div>

            {/* Fifth Section */}
            <div className="px-4 mb-20">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 pb-5 pt-10">Do We Share the Same Values?</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
                    <ServiceCard
                        icon={"Gauge"}
                        title={"Fast time-to-value"}
                        services={["Offering an iterative approach for long-term transformational initiatives, we manage to start providing tangible business value as early as possible. Even first small steps towards a more consistent and balanced IT environment optimize operational expenses, like high maintenance costs for obsolete IT assets."]                        }
                        desc={null}
                    />
                    <ServiceCard
                        icon={"CircleDollarSign"}
                        title={"Fair Pricing"}
                        services={["We apply a pricing model depending on the nature of the consulting service we render.","Fixed price – for time-bound services with clearly defined deliverables: a feasibility study, solution prototyping, market research.","Time & Material – for long-term involvements when the service scope can’t be estimated accurately at the start: an operational review of an IT department, an IT audit, modernization of a bunch of business apps."]}
                        desc={null}
                    />
                    <ServiceCard
                        icon={"Trophy"}
                        title={"Value Driven IT Strategies"}
                        services={["The landscape of IT technologies and innovations is vast and growing. We help companies navigate it and make smart IT investments into areas with real profit potential. When planning an IT strategy, we communicate explicitly the value of changes, typically centered around cost reduction, workflow automation, expansion into new revenue channels or service quality improvement. Our value-oriented approach earned us the presence in the prestigious Global Outsourcing 100 listing."]}
                        desc={null}
                    />
                    <ServiceCard
                        icon={"Handshake"}
                        title={"Assisted Transition To Better IT"}
                        services={["We provide a full-service package of assistance for IT projects – we plan, design, implement and continuously support changes envisaged in the IT strategy. You don’t have to bounce between several teams down the road of your transition to an optimized IT infrastructure or digitally transformed processes."]                        }
                        desc={null}
                    />
                </div>
            </div>

            <Footer />
            </div>
        </section>
    );
}