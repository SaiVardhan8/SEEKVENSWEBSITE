"use client"
import React from 'react';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import NavigationMenu from '@/components/NavigationMenu';
import Footer from '@/components/Footer';
// import { ServiceCard } from '@/components/Card';
import { ImageServiceCard } from '@/components/CardWithImage';
import { CircleCheck } from 'lucide-react';
import SoftwarePortfolio from '@/components/SoftwarePortfolio';
import SoftwareDevelopmentSteps from '@/components/SoftwareDevelopmentSteps'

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

export default function Business() {
  return (
    <section>
      <NavigationMenu />
      <div>
        <div className="relative w-full h-[60vh] md:h-screen bg-gradient-to-b from-[#52B7B7] to-white border-b-2 border-gray-200">
          <div className="w-full md:w-[40%] pt-10 md:pt-20 px-4 md:pl-8">
            <p className="text-3xl md:text-5xl font-bold">Software Development Services​​</p>
            <p className="pt-4 text-sm md:text-lg font-normal">Our Passion is to Deliver Software that Helps You Succeed</p>
            <p className="pt-4 pb-4 text-xs md:text-md font-normal text-teal">
              Combining over 30 years of experience in IT and a great drive for innovation, Edvenswa designs and builds software to rely on: secure, high-performing, scalable, and user-friendly.
            </p>
            <p className="pt-2 pb-6 text-xs md:text-md font-normal text-teal">
              We are ready to offer end-to-end development that covers everything from business analysis to software delivery and support, help modernize your legacy software, or augment your team with our IT experts at any stage of SDLC.
            </p>
            <Link href="/contact-us" className="inline-block bg-teal-500 text-white px-4 py-2 rounded text-sm md:text-base">
              Get in touch
            </Link>
          </div>
        </div>

        <div className="w-full md:w-[40%] pt-10 px-4 md:pl-8 pb-8">
          <h2 className="text-3xl md:text-5xl font-bold">We provide clients with award-winning services</h2>
        </div>

        <div className="px-4">
          <h2 className="inline-block uppercase tracking-wider text-gray-800 font-semibold bg-gray-200 px-2">Why Choose Us</h2>
        </div>

        <h2 className="pt-5 px-4 text-gray-800 text-2xl md:text-3xl font-bold">Why Choose Edvenswa for Your Software Development Project</h2>
        <div className="px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-10">
          {/* Column 1 */}
          <div className="border-l-4 border-gray-300 pl-4 text-left">
            <h3 className="text-3xl md:text-5xl font-bold">16 <span className="text-sm align-sub">Years</span></h3>
            <p className="text-xs md:text-sm">Proven Track Record</p>
          </div>

          {/* Column 2 */}
          <div className="border-l-4 border-gray-300 pl-4 text-left">
            <h3 className="text-3xl md:text-5xl font-bold">98%</h3>
            <p className="text-xs md:text-sm">Customer Retention</p>
          </div>

          {/* Column 3 */}
          <div className="border-l-4 border-gray-300 pl-4 text-left">
            <h3 className="text-3xl md:text-5xl font-bold">1000+</h3>
            <p className="text-xs md:text-sm">Projects<br />We Have Completed</p>
          </div>

          {/* Column 4 (with image) */}
          <div className="border-l-4 border-gray-300 pl-4 flex items-center">
            <Image src="/BSE-300x102.png" alt="BSE Logo" width={80} height={40} />
          </div>
        </div>

        <div className="px-4 pt-10 my-10">
          <p className="text-xl md:text-3xl font-medium text-gray-900">Guaranteed Service Quality</p>
          <div className="pl-4 md:pl-6 pt-8 flex items-start gap-4 text-sm md:text-xl font-medium text-gray-500">
            <CircleCheck className="text-teal-500 mt-1 w-6 h-6 flex-shrink-0" />
            <p>Quality-first approach based on a mature ISO 9001-certified quality management system.</p>
          </div>
          <div className="pl-4 md:pl-6 pt-2 flex items-start gap-4 text-sm md:text-xl font-medium text-gray-500">
            <CircleCheck className="text-teal-500 mt-1 w-6 h-6 flex-shrink-0" />
            <p>ISO 27001-certified security management that relies on comprehensive policies and processes, advanced security technology, and skilled professionals.</p>
          </div>
          <div className="pl-4 md:pl-6 pt-2 flex items-start gap-4 text-sm md:text-xl font-medium text-gray-500">
            <CircleCheck className="text-teal-500 mt-1 w-6 h-6 flex-shrink-0" />
            <p>A leading outsourcing provider featured on the Global Outsourcing.</p>
          </div>
          <div className="pl-4 md:pl-6 pt-2 flex items-start gap-4 text-sm md:text-xl font-medium text-gray-500">
            <CircleCheck className="text-teal-500 mt-1 w-6 h-6 flex-shrink-0" />
            <p>We prioritize service quality and guarantee exceptional standards in all our offerings.</p>
          </div>
          <div className="pl-4 md:pl-6 pt-2 flex items-start gap-4 text-sm md:text-xl font-medium text-gray-500">
            <CircleCheck className="text-teal-500 mt-1 w-6 h-6 flex-shrink-0" />
            <p>Our customer satisfaction is paramount, and we take immediate action to address any concerns or issues to maintain the highest level of service quality.</p>
          </div>
        </div>

        <div className="px-4 pt-4">
          <h2 className="inline-block uppercase tracking-wider text-gray-800 font-semibold bg-gray-200 px-2">Strategic Partnerships</h2>
        </div>
        <div className="px-4 my-10">
          <LogoSlider />
        </div>

        <div className="px-4 pt-4">
          <h2 className="inline-block uppercase tracking-wider text-gray-800 font-semibold bg-gray-200 px-2">Trusted By Leaders</h2>
        </div>
        <div>
          <LogoSliderTwo />
        </div>

        <div className="px-4 pt-10 text-center">
          <h2 className="inline-block uppercase tracking-wider text-gray-800 font-semibold bg-gray-200 px-2">How we do</h2>
          <h2 className="text-gray-900 text-2xl md:text-4xl pt-4 font-bold">Different Collaboration Scenarios for Your Software Development</h2>
        </div>

        <div className="px-4 pt-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <ImageServiceCard
              imageSrc={"/svg-edited.svg"}
              title={"Custom Software Development"}
              services={[
                "Tailored software solutions aligned with your unique business processes.",
                "Built for scalability and adaptability to future business needs."
              ]}
              desc={null}
            />
            <ImageServiceCard
              imageSrc={"/crm.svg"} // Replace with your actual image path
              title={"Software Product Development"}
              services={[
                "End-to-end development of SaaS, mobile, and desktop products.",
                "MVP launch in 1–4 months with biweekly or monthly releases."
              ]}
              desc={null}
            />
            <ImageServiceCard
              imageSrc={"/ecommerce.svg"} // Replace with your actual image path
              title={"Full Software Development Outsourcing"}
              services={[
                "Self-managed development teams to cover your entire SDLC.",
                "Overcome internal expertise/resource gaps efficiently."
              ]}
              desc={null}
            />
            <ImageServiceCard
              imageSrc={"/support.svg"} // Replace with your actual image path
              title={"Software Support & Maintenance"}
              services={[
                "Continuous performance monitoring and issue resolution.",
                "Proactive optimization, new feature delivery, and integrations."
              ]}
              desc={null}
            />
            <ImageServiceCard
              imageSrc={"/team-aug.svg"} // Replace with your actual image path
              title={"Team Augmentation"}
              services={[
                "Access from 0.5 to 150+ FTEs across backend, frontend, mobile, DevOps, QA, and more.",
                "Flexibly scale your team to meet project demands."
              ]}
              desc={null}
            />
            <ImageServiceCard
              imageSrc={"/dedicated-team.svg"} // Replace with your actual image path
              title={"Dedicated Teams"}
              services={[
                "Pre-vetted, collaborative teams tailored to your project.",
                "Quickly address skill gaps and accelerate your delivery timeline."
              ]}
              desc={null}
            />
          </div>
        </div>

        <div className="pt-20">
          <SoftwarePortfolio />
        </div>

        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 pb-5 px-4 md:pl-10 pt-10">
            Software for Advanced Business Tasks
          </h2>
          <div className="px-4 md:px-10 pt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-sm md:text-xl text-gray-500 pb-5">
            {/* Card 1 */}
            <div className="flex-1 border-2 border-gray-600 rounded-md p-4 md:p-6 shadow-md text-center">
              <h3 className="text-teal-500 font-semibold mb-2">Big Data</h3>
              <h4>Scalable software that aggregates and processes huge volumes of data with high velocity.</h4>
            </div>
            {/* Card 2 */}
            <div className="flex-1 border-2 border-gray-600 rounded-md p-4 md:p-6 shadow-md text-center">
              <h3 className="text-teal-500 font-semibold mb-2">Artificial Intelligence</h3>
              <h4>Software capable of drawing insights and triggering actions based on historical and real-time data processing.</h4>
            </div>
            {/* Card 3 */}
            <div className="flex-1 border-2 border-gray-600 rounded-md p-4 md:p-6 shadow-md text-center">
              <h3 className="text-teal-500 font-semibold mb-2">Data Science</h3>
              <h4>Software that can find sophisticated patterns in data and continuously learn to deliver more accurate results.</h4>
            </div>
            {/* Card 4 */}
            <div className="flex-1 border-2 border-gray-600 rounded-md p-4 md:p-6 shadow-md text-center">
              <h3 className="text-teal-500 font-semibold mb-2">Internet of Things</h3>
              <h4>Software that allows for fast processing and mining of data captured by physical objects.</h4>
            </div>
            {/* Card 5 */}
            <div className="flex-1 border-2 border-gray-600 rounded-md p-4 md:p-6 shadow-md text-center">
              <h3 className="text-teal-500 font-semibold mb-2">Computer Vision</h3>
              <h4>Software to recognize patterns and classify objects in digital images and videos.</h4>
            </div>
            {/* Card 6 */}
            <div className="flex-1 border-2 border-gray-600 rounded-md p-4 md:p-6 shadow-md text-center">
              <h3 className="text-teal-500 font-semibold mb-2">Augmented Reality</h3>
              <h4>Software capable of laying virtual objects over real surroundings.</h4>
            </div>
            {/* Card 7 */}
            <div className="flex-1 border-2 border-gray-600 rounded-md p-4 md:p-6 shadow-md text-center">
              <h3 className="text-teal-500 font-semibold mb-2">Virtual Reality​</h3>
              <h4>Software that creates fictional environment with 3D objects and realistic acoustics.</h4>
            </div>
            {/* Card 8 */}
            <div className="flex-1 border-2 border-gray-600 rounded-md p-4 md:p-6 shadow-md text-center">
              <h3 className="text-teal-500 font-semibold mb-2">Blockchain​</h3>
              <h4>Software with decentralized and highly secure data storage enabling direct peer-to-peer transactions.</h4>
            </div>
          </div>
        </div>

        {/* <div className="px-4 md:px-10 py-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 pb-5">
            Key Features of E-Learning Software We Deliver
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-10">
          </div>
        </div> */}

        <div>
          <SoftwareDevelopmentSteps />
        </div>

        <Footer />
      </div>
    </section>
  );
}
