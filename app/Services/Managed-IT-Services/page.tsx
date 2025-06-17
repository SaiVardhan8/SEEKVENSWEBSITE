"use client"
import React from 'react';
import Link from 'next/link';
import NavigationMenu from '@/components/NavigationMenu';
import Footer from '@/components/Footer';
import Image from 'next/image';
import {ServiceCard} from '@/components/Card';
import { CircleCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
// import { FaLinkedin, FaTwitter } from 'react-icons/fa';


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
                    <p className="text-3xl md:text-5xl font-bold">Managed IT Services​</p>
                    <p className="pt-5 text-sm md:text-lg font-normal">Keep Your IT infrastructure Stable & Scalable With Edvenswa</p>
                    <p className="pt-8 pb-8 text-xs md:text-md font-normal text-teal">
                        13 years in IT, Edvenswa can become your trusted partner to monitor, troubleshoot and evolve all (or any) components of IT infrastructure. We keep the process and costs transparent by documenting the service scope and KPIs in an SLA.
                    </p>
                    <Link href="/contact-us" className="inline-block bg-teal-500 text-white px-4 py-2 rounded text-sm md:text-base">
                        Get in touch
                    </Link>
                </div>
            </div>

            {/* First Section */}
            <div className="px-4 py-10">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 pb-5 pt-10">IT Components We Manage</h2>
                <h2 className="text-sm md:text-xl font-bold text-gray-500 pb-5 pt-10">
                    * We outline a sample set of IT components as it will be individual for each company’s infrastructure and IT assets.
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10">
                    <ServiceCard
                        icon={null}
                        title={"Hardware"}
                        services={["Desktops", "Laptops", "Mobile devices", "IoT Devices"]}
                        desc={null}
                    />
                    <ServiceCard
                        icon={null}
                        title={"Software & System Integrations"}
                        services={["Custom and off-the-shelf applications",
                            "Custom and OOTB ESBs/message brokers"]}
                        desc={null}
                    />
                    <ServiceCard
                        icon={null}
                        title={"Networks"}
                        services={["Switches", "Routers", "Wireless Access Points", "Modems", "Hub", "Servers"]}
                        desc={null}
                    />
                    <ServiceCard
                        icon={null}
                        title={"Data Storage (cloud-based and on-premises)"}
                        services={["Databases", "Data Warehouses", "Data Lakes"]}
                        desc={null}
                    />
                    <ServiceCard
                        icon={null}
                        title={"Security Tools"}
                        services={["Firewalls",
                                    "SIEM",
                                    "IAM",
                                    "Network Security Monitoring Tools",
                                    "Antivirus"]}
                        desc={null}
                    />
                    <ServiceCard
                        icon={null}
                        title={"Software & System Integrations"}
                        services={["Development & Testing Environments",
                            "CI/CD Ppeline",
                            "Containerization Tools",
                            "Dependency Management Systems"]}
                        desc={null}
                    />
                </div>
            </div>
            
            {/* Second Section */}
            <div className="px-4 pt-10 my-10">
                <p className="pl-4 text-lg md:text-2xl font-medium">Why Edvenswa</p>
                <div className="pl-4 md:pl-6 pt-8 flex items-start gap-4 text-sm md:text-md font-normal text-gray-500">
                    <CircleCheck className="text-teal-500 flex-shrink-0 w-6 h-6" />
                    <p>
                    34 years in the IT industry and 13 years of experience in ITSM.</p>
                </div>
                <div className="pl-4 md:pl-6 pt-2 flex items-start gap-4 text-sm md:text-md font-normal text-gray-500">
                    <CircleCheck className="text-teal-500 flex-shrink-0 w-6 h-6" />
                    <p>An expert IT team holding a range of certificates, among which are AWS Certified Solution Architect, Red Hat Certified System Administrator (RHCSA), Microsoft Certified Professional (MCP), AWS Certified SysOps Administrator (SOA).</p>
                </div>
                <div className="pl-4 md:pl-6 pt-2 flex items-start gap-4 text-sm md:text-md font-normal text-gray-500">
                    <CircleCheck className="text-teal-500 flex-shrink-0 w-6 h-6" />
                    <p>
                    Ability to bring excellence and innovation to each project, as proved by the prestigious Global Outsourcing 100 listing.</p>
                </div>
                <div className="pl-4 md:pl-6 pt-2 flex items-start gap-4 text-sm md:text-md font-normal text-gray-500">
                    <CircleCheck className="text-teal-500 flex-shrink-0 w-6 h-6" />
                    <p>
                    Having industry-wide experience - healthcare, retail, manufacturing, financial services, marketing and advertising, etc. - we apply personal approach to each customer.</p>
                </div>
                <div className="pl-4 md:pl-6 pt-2 flex items-start gap-4 text-sm md:text-md font-normal text-gray-500">
                    <CircleCheck className="text-teal-500 flex-shrink-0 w-6 h-6" />
                    <p>
                    Ensuring pricing transparency and SLA flexibility. We are quick to provide a custom quote upon request.</p>
                </div>
                <div className="pl-4 md:pl-6 pt-2 flex items-start gap-4 text-sm md:text-md font-normal text-gray-500">
                    <CircleCheck className="text-teal-500 flex-shrink-0 w-6 h-6" />
                    <p>
                    Mature quality management system testified with ISO 9001 certification to ensure value-driven service delivery.</p>
                </div>
                <div className="pl-4 md:pl-6 pt-2 flex items-start gap-4 text-sm md:text-md font-normal text-gray-500">
                    <CircleCheck className="text-teal-500 flex-shrink-0 w-6 h-6" />
                    <p>
                    ISO 27001-certified information security management system to assure the rock-solid safety of the customers&apos; data we access.</p>
                </div>
            </div>
            
            {/* Third Section */}
            <div className="px-4 pt-10 my-10">
            <LogoSlider/>
            </div>

            {/* Fourth Section */}
            <div className="px-4 py-10">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 pb-5 pt-10">Managed IT Services Edvenswa Delivers</h2>
                <h2 className="text-sm md:text-xl font-bold text-gray-500 pb-5 pt-10">We plan a scope of managed IT services individually for each client.</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
                <ServiceCard
                    icon={"Star"}
                    title={"Strategic IT Infrastructure Consulting"}
                    services={[
                        "Analysis of the IT infrastructure state with focus on scalability, operational efficiency, and security",
                        "IT infrastructure optimization roadmap with tactical solutions to identified problems",
                        "IT infrastructure cost optimization"
                    ]}
                    desc={null}
                    />

                    <ServiceCard
                    icon={"Star"}
                    title={"IT Infrastructure Monitoring 24/7"}
                    services={[
                        "Configuration of tools for infrastructure monitoring and alerting (Prometheus, Nagios)",
                        "Reporting on availability, uptime, and response time of every infrastructure node",
                        "Troubleshooting to maintain infrastructure productivity",
                        "Managed Network Operations Center (NOC)"
                    ]}
                    desc={null}
                    />

                    <ServiceCard
                    icon={"Star"}
                    title={"IT Infrastructure Administration"}
                    services={[
                        "User administration, regular software configuration and updates",
                        "Management of servers, network, cloud and on-premises data centers, and cloud services",
                        "Virtual desktop administration",
                        "Vulnerability assessment",
                        "Regular compliance review (HIPAA, GDPR, PCI DSS, FDA, etc.) and reporting"
                    ]}
                    desc={null}
                    />

                    <ServiceCard
                    icon={"Star"}
                    title={"IT Help Desk"}
                    services={[
                        "L1 help desk – resolution of user issues",
                        "L2 help desk – resolution of technical issues that don’t require code changes",
                        "L3 help desk – resolution of technical issues at the code level"
                    ]}
                    desc={null}
                    />

                    <ServiceCard
                    icon={"Star"}
                    title={"Cloud Management"}
                    services={[
                        "AWS, Azure and multi-cloud infrastructure management",
                        "Application troubleshooting",
                        "Applications and data migration to the cloud",
                        "Cloud monitoring and optimization"
                    ]}
                    desc={null}
                    />

                    <ServiceCard
                    icon={"Star"}
                    title={"Managed Application Services"}
                    services={[
                        "Application monitoring with a focus on availability and response time",
                        "Application troubleshooting",
                        "Application modernization (re-engineering, re-architecting, redesign)",
                        "Application evolution with continuous delivery of new features"
                    ]}
                    desc={null}
                    />

                    <ServiceCard
                    icon={"Star"}
                    title={"Managed DevOps"}
                    services={[
                        "Deployment of CI/CD pipeline",
                        "Implementation of containerization strategy (Kubernetes or Apache Mesos)",
                        "Implementation of test automation",
                        "Design of automated monitoring solutions"
                    ]}
                    desc={null}
                    />

                    <ServiceCard
                    icon={"Star"}
                    title={"Managed Security"}
                    services={[
                        "Security audits",
                        "Vulnerability assessment",
                        "Penetration testing",
                        "Compliance program planning/assessment"
                    ]}
                    desc={null}
                    />
                </div>
            </div>

            <div className="px-4 py-6">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 pb-5">
                    How We Make Our Cooperation Comfortable and Risk-Free
                </h2>
                <div className="grid grid-cols-1 gap-6 mt-10">
                    {/* Card 1 */}
                    <div className="bg-gray-50 p-4 md:p-6 rounded-md shadow-sm flex items-start gap-4 md:gap-6">
                    <div className="text-teal-600 text-3xl md:text-4xl">
                        <Image src="/pattern.svg" alt="" width={60} height={60} />
                    </div>
                    <div>
                        <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                        Flexible Co-operation Models
                        </h3>
                        <p className="text-sm md:text-md text-gray-600">
                        Edvenswa is a full-service MSP provider – we can take care of all IT operations within your company.
                        </p>
                    </div>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-gray-50 p-4 md:p-6 rounded-md shadow-sm flex items-start gap-4 md:gap-6">
                    <div className="text-teal-600 text-3xl md:text-4xl">
                        <Image src="/integration-risks-1.svg" alt="" width={60} height={60} />
                    </div>
                    <div>
                        <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                        SLA Based Service Delivery
                        </h3>
                        <p className="text-sm md:text-md text-gray-600">
                        We ensure service transparency and build trust by documenting and signing a Service Level Agreement (SLA) that clearly defines the services, delivery terms, and KPIs.
                        </p>
                    </div>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-gray-50 p-4 md:p-6 rounded-md shadow-sm flex items-start gap-4 md:gap-6">
                    <div className="text-teal-600 text-3xl md:text-4xl">
                        <Image src="/pattern.svg" alt="" width={60} height={60} />
                    </div>
                    <div>
                        <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                        24/7 Availability & Fast Responsiveness
                        </h3>
                        <p className="text-sm md:text-md text-gray-600">
                        Our team is available round-the-clock to address critical issues and ensure seamless IT operations with minimal downtime.
                        </p>
                    </div>
                    </div>

                    {/* Card 4 */}
                    <div className="bg-gray-50 p-4 md:p-6 rounded-md shadow-sm flex items-start gap-4 md:gap-6">
                    <div className="text-teal-600 text-3xl md:text-4xl">
                        <Image src="/integration-risks-1.svg" alt="" width={60} height={60} />
                    </div>
                    <div>
                        <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                        Smooth Communication
                        </h3>
                        <p className="text-sm md:text-md text-gray-600">
                        We maintain transparent and structured communication to align with your teams effectively, providing regular updates and prompt feedback channels.
                        </p>
                    </div>
                    </div>

                    {/* Card 5 */}
                    <div className="bg-gray-50 p-4 md:p-6 rounded-md shadow-sm flex items-start gap-4 md:gap-6">
                    <div className="text-teal-600 text-3xl md:text-4xl">
                        <Image src="/pattern.svg" alt="" width={60} height={60} />
                    </div>
                    <div>
                        <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                        Knowledge Transfer
                        </h3>
                        <p className="text-sm md:text-md text-gray-600">
                        We ensure comprehensive knowledge transfer to your in-house teams, helping you sustain and scale IT operations independently when needed.
                        </p>
                    </div>
                    </div>

                    {/* Card 6 */}
                    <div className="bg-gray-50 p-4 md:p-6 rounded-md shadow-sm flex items-start gap-4 md:gap-6">
                    <div className="text-teal-600 text-3xl md:text-4xl">
                        <Image src="/integration-risks-1.svg" alt="" width={60} height={60} />
                    </div>
                    <div>
                        <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                        Guaranteed Quality & Data Security
                        </h3>
                        <p className="text-sm md:text-md text-gray-600">
                        We follow strict quality assurance protocols and industry-leading security practices to protect your systems and data from risks, breaches, and compliance violations.
                        </p>
                    </div>
                    </div>
                </div>
            </div>

            {/* Sixth Section */}
            <div className="px-4 py-10">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 pb-5 pt-10">Flexible Pricing for IT Management Services</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-10">
                    <ServiceCard
                        icon={"Star"}
                        title={"Per-ticket Pricing"}
                        services={[
                            "Best for: L1, L2 support, security management",
                            "We define the ticket cost at the start of cooperation",
                            "You get charged based on the volume of incidents resolved monthly",
                        ]}
                        desc={null}
                    />
                    <ServiceCard
                        icon={"Star"}
                        title={"Fixed Monthly Fee"}
                        services={[
                            "Best for: L3 support (defect fixes, minor functional changes), security management",
                            "You pay in advance at a reduced hourly rate",
                            "We deliver continuous support within the prepaid hours"
                        ]}
                        desc={null}
                        />
                    <ServiceCard
                        icon={"Star"}
                        title={"Time & Material (Hourly Billing with Cap)"}
                        services={[
                            "Best for: Application and/or IT infrastructure evolution",
                            "Covers substantial changes or new functionality",
                            "End-of-month invoice based on reported hours or efforts"
                        ]}
                        desc={null}
                        />
                    <ServiceCard
                        icon={"Star"}
                        title={"Mixed Model (Fixed Monthly Fee + T&M)"}
                        services={[
                            "Best for: Long-term cooperation with mixed services",
                            "Combines different pricing models for different activities",
                            "Flexible and scalable for diverse business needs"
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

