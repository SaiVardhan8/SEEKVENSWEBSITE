"use client"
import React from 'react';
import Link from 'next/link';
import NavigationMenu from '@/components/NavigationMenu';
import Footer from '@/components/Footer';
import Image from 'next/image';
import {ServiceCard} from '@/components/Card';
import { CircleCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import BlackCard from '@/components/BlackCard';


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
            <div className="w-full md:w-[38%] pt-10 px-4 md:pl-8">
              <p className="text-3xl md:text-5xl font-bold">IT Outsourcing Services​</p>
              <p className="pt-5 text-sm md:text-lg font-normal">
                Optimize Current Operations. Launch New Projects.
              </p>
              <p className="pt-8 pb-8 text-xs md:text-md font-normal text-teal">
                IT outsourcing services include application development,
                infrastructure and software support and maintenance, data center
                management, and other initiatives. With 13 years in IT, Edvenswa
                takes over any IT tasks you want to outsource or cooperates with
                your vendors to provide the services.
              </p>
              <Link
                href="/contact-us"
                className="inline-block bg-teal-500 text-white px-4 py-2 rounded text-sm md:text-base"
              >
                Get in touch
              </Link>
            </div>
          </div>

          {/* Black Card Section */}
          <div className="px-4 py-10">
            <h1 className="text-2xl md:text-4xl font-bold">
              IT Outsourcing with Edvenswa in Figures
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10">
              <BlackCard
                percentage="1.5-2x"
                text="revenue growth from new IT-based business initiatives"
              />
              <BlackCard
                percentage="Over 2x"
                text="reduced IT service costs thanks to our best practices"
              />
              <BlackCard
                percentage="2.5x"
                text="higher business growth due to freed resources"
              />
            </div>
          </div>

          {/* Service Card Section */}
          <div className="px-4 pb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 pb-5 pt-10">
              Co-operation Models We Support
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10">
              <ServiceCard
                icon={"UserCog"}
                title={"Staff Augmentation"}
                services={["Cover resource or skill gaps of your in-house IT team with our experts managed by you directly."]}
                desc={null}
              />
              <ServiceCard
                icon={"Users"}
                title={"Self-managed Team"}
                services={[
                  "Get a self-managed team led by Edvenswa&apos;s PM or Team Lead to carry out your IT initiative.",
                ]}
                desc={null}
              />
              <ServiceCard
                icon={"Handshake"}
                title={"Full Outsourcing"}
                services={[
                  "We take care of your specific IT function(s) with full responsibility for their quality and related risks.",
                ]}
                desc={null}
              />
            </div>
          </div>

          {/* Third Section with Black Cards */}
          <div className="px-4 pb-10">
            <h1 className="text-2xl md:text-4xl font-bold">
              Why Choose Edvenswa
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10">
              <BlackCard percentage="3,600+" text="projects completed" />
              <BlackCard percentage="750+" text="employees onboard" />
              <BlackCard percentage="50%" text="IT experts are seniors" />
            </div>
            <div className="pl-4 md:pl-6 pt-8 flex items-start gap-4 text-sm md:text-md font-medium text-gray-500">
              <CircleCheck className="text-teal-500 flex-shrink-0 w-6 h-6" />
              <p>Full-scale Project Management Office to handle projects of any complexity.</p>
            </div>
            <div className="pl-6 flex items-start gap-2 text-xl font-medium text-gray-500 mb-2">
              <CircleCheck className="text-teal-500 mt-1" />
              <p>16 years in help-desk on ITIL principles.</p>
            </div>
            <div className="pl-6 flex items-start gap-2 text-xl font-medium text-gray-500 mb-2">
              <CircleCheck className="text-teal-500 mt-1" />
              <p>10 years in DevOps practices.</p>
            </div>
            <div className="pl-6 flex items-start gap-2 text-xl font-medium text-gray-500 mb-2">
              <CircleCheck className="text-teal-500 mt-1" />
              <p>
                Mature quality management system proved with ISO 9001
                certificate to deliver tangible service value and predictable
                results.
              </p>
            </div>
            <div className="pl-6 flex items-start gap-2 text-xl font-medium text-gray-500 mb-2">
              <CircleCheck className="text-teal-500 mt-1" />
              <p>
                Solid security management system backed by ISO 27001
                certification to protect the customers’ data we access.
              </p>
            </div>
            <div className="pl-6 flex items-start gap-2 text-xl font-medium text-gray-500 mb-2">
              <CircleCheck className="text-teal-500 mt-1" />
              <p>
                62% of our revenue from the customers we serve for more than 2
                years, such as eBay, IBM, Baxter, NASA JPL, Nielsen, and more.
              </p>
            </div>
          </div>

          {/* Logo Slider Section */}
          <div className="px-4 pb-10">
            <LogoSlider />
          </div>

          {/* Fifth Section with Service Cards */}
          <div className="px-4 pb-5">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 pb-5 pt-10">
              Edvenswa&apos;s Approach To IT Service Delivery
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10">
              <ServiceCard
                icon={"CircleDollarSign"}
                title={"Flexible Pricing Options"}
                services={[
                  "Fixed price.",
                  "Time & Material (with a cap).",
                  "Per-ticket pricing.",
                  "Fixed monthly fee.",
                ]}
                desc={null}
              />
              <ServiceCard
                icon={"HandCoins"}
                title={"Ensured IT Cost Reduction"}
                services={[
                  "Offshore outsourcing.",
                  "Advanced techs for best ratio of business value.",
                  "Agile, DevOps, shift-left QA approach, test automation.",
                  "Cloud resource consumption optimization.",
                  "Increased team efficiency due to established project management practices.",
                  "Resources with lower rates work on routine tasks; resources with low performance are replaced.",
                ]}
                desc={null}
              />
              <ServiceCard
                icon={"Handshake"}
                title={"Cooperation Flexibility"}
                services={[
                  "Wide pool of roles – project managers, developers, DevOps, architects, QA engineers, support specialists, data experts, etc.",
                  "We’re open to co-sourcing.",
                  "No vendor lock-in - we’re ready to assist with transferring knowledge to a new vendor.",
                  "From 0.5 FTE to 150+ FTE.",
                  "Co-operation term: 1 month – 10+ years.",
                  "All software code is owned by your organization.",
                  "24/7 services to cover all time zones from North America to Australia and New Zealand.",
                ]}
                desc={null}
              />
              <ServiceCard
                icon={"ChartNoAxesCombined"}
                title={"Quarterly Service Improvements"}
                services={[
                  "Regular roadmap revision (stated business needs vs. current business needs; value we bring vs. highest possible value, etc.).",
                  "Proactive approach: we analyze processes/solutions and suggest adding improvements and possible competitive advantages.",
                  "Anticipating, openly communicating and effectively managing potential stumbling blocks in cooperation.",
                ]}
                desc={null}
              />
              <ServiceCard
                icon={"CircleCheck"}
                title={"Regulatory Compliance"}
                services={[
                  "ISO 9001 certification to assure the quality of the services delivered.",
                  "ISO 27001 certifications to assure the security of our customers’ data.",
                  "Compliance with industry-specific regulations: HIPAA, GAMP, PCI DSS, SOC 3, GDPR, etc.",
                ]}
                desc={null}
              />
              <ServiceCard
                icon={"House"}
                title={"Visibility & KPI-based Results"}
                services={[
                  "Use of resources (actual vs. planned).",
                  "Current issues & potential risks.",
                  "Team productivity and service quality KPIs, etc.",
                ]}
                desc={null}
              />
            </div>
          </div>

          {/* Sixth Section with Horizontal Cards */}
          <div className="px-4 pb-5">
            <section className="px-4 md:px-16 py-10 bg-white">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 pt-4">
                Edvenswa&apos;s IT Outsourcing - Q&A
              </h2>
              <div className="space-y-6">
                {/* Card 1 */}
                <div className="bg-gray-50 p-4 md:p-6 rounded-md shadow-sm flex items-start gap-4 md:gap-6">
                  <div className="text-teal-600 text-3xl md:text-4xl">
                    <Image src="/pattern.svg" alt="" width={60} height={60} />
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                      How do I know whether my IT costs may be reduced?
                    </h3>
                    <p className="text-sm md:text-md text-gray-600">
                     We analyze the current state of your IT to see the potential for its improvement and then compare the TCO of your IT managed in-house vs. by Edvenswa. As a rule, our best practices (Agile, DevOps, Integrated Manual and Automated Testing, etc.) help to achieve over 2x effectiveness of your current investments.
                    </p>
                  </div>
                </div>

                {/* Card 2 */}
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
                        Doesn’t IT outsourcing pose a threat to corporate data security?                    
                    </h3>
                    <p className="text-sm md:text-md text-gray-600">
                      We analyze the current state of your IT to see the potential for its improvement and then compare the TCO of your IT managed in-house vs. by Edvenswa. As a rule, our best practices (Agile, DevOps, Integrated Manual and Automated Testing, etc.) help to achieve over 2x effectiveness of your current investments.
                    </p>
                  </div>
                </div>

                {/* Card 2 */}
                <div className="bg-gray-50 p-4 md:p-6 rounded-md shadow-sm flex items-start gap-4 md:gap-6">
                  <div className="text-teal-600 text-3xl md:text-4xl">
                    <Image
                      src="/integration-process-1.svg"
                      alt=""
                      width={60}
                      height={60}
                    />
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                      Can an IT outsourcing vendor guarantee against premature service termination?
                    </h3>
                    <p className="text-sm md:text-md text-gray-600">
                      Being a trusted tech partner, Edvenswa welcomes opportunities to provide IT outsourcing services for as long as 10 years, so you don&apos;t have to worry about sudden discontinuation from our side. Still, our contracts always include a substantial transition period to ensure no &apos;service downtime&apos; for our customers.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Fourth Section */}
          <div className="px-4 pb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 pb-5 pt-10">
              Our Outsourcing Service Options
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10">
              <ServiceCard
                icon={null}
                title={"Full-service IT Outsourcing"}
                services={["Outsource any IT tasks (development, support, management, etc.) to Edvenswa – and we will make sure to deliver the best outcomes."]}
                desc={null}
              />
              <ServiceCard
                icon={null}
                title={"Co-sourcing with an in-house IT team"}
                services={[
                  "Delegate your IT operations and execution of new IT-related business initiatives to Edvenswa – and let your team focus on other tasks.",
                ]}
                desc={null}
              />
              <ServiceCard
                icon={null}
                title={"Co-sourcing With Other Vendors"}
                services={[
                  "Strengthen your IT vendor ecosystem with Edvenswa as an experienced professional in any IT domain that may require vendor assistance.",
                ]}
                desc={null}
              />
            </div>
          </div>

          <Footer />
        </div>
      </section>
    );
}