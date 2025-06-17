"use client"
import React from 'react';
import Link from 'next/link';
import NavigationMenu from '@/components/NavigationMenu';
import Footer from '@/components/Footer';
import {ImageServiceCard} from '@/components/CardWithImage';
import TestingTypesAccordion from '@/components/ExpandableSections';
import CooperationModelsAccordion from '@/components/Cooperation_Models';

const testingOfferings = [
      {
        title: "Types of Applications We Test",
        items: ["Web", "Desktop", "Mobile Applications", "Legacy Applications", "ERP Applications"]
      },
      {
        title: "Our Enterprise Software Testing Offerings",
        items: ["ERP", "CRM", "Regression process automation", "Database performance testing", "System integration testing", "Customer service software testing", "Financial service management"]
      },
      {
        title: "Our Testing for Risk-Free Integration",
        items: ["Requirements testing", "System testing", "API testing", "Platform testing", "Integration testing"]
      },
      {
        title: "Our Healthcare Testing Expertise",
        items: ["Electronic health and medical record software", "Medical workflow management", "HIPAA", "Clinical research platforms", "Health information exchange", "Clinical data repositories", "Claims engine management", "Electronic health billing software"]
      }
    ];


export default function Business() {
    return (
        <section>
            <NavigationMenu />
            <div>
            <div className="relative w-full h-[60vh] md:h-screen bg-gradient-to-b from-[#52B7B7] to-white border-b-2 border-gray-200">
                <div className="w-full md:w-[40%] pt-10 px-4 md:pl-8">
                    <p className="text-3xl md:text-5xl font-bold">Professional Software Testing Company​</p>
                    <p className="pt-5 text-sm md:text-lg font-normal">Our Passion is to Deliver Software that Helps You Succeed</p>
                    <p className="pt-2 pb-4 text-xs md:text-md font-normal text-teal">
                        Edvenswa has developed extensive testing expertise across various industries, including healthcare, manufacturing, retail, wholesale, logistics, and more. 
                        Our team of goal-driven and self-managed testing experts can seamlessly integrate into your project within a short timeframe of 1-3 days. 
                        They possess the necessary skills to thoroughly validate every aspect of your software, including functionality, integrations, performance, usability, and security.
                    </p>
                    <Link href="/contact-us" className="inline-block bg-teal-500 text-white px-4 py-2 rounded text-sm md:text-base">
                        Get in touch
                    </Link>
                </div>
            </div>

            <div>
              {/* Testing Offerings Section */}
              <section className="bg-gray-900 text-white py-16">
                <div className="container mx-auto px-4">
                  <h2 className="text-2xl md:text-3xl font-bold mb-12 text-teal-400">
                    Various Offerings in Testing
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {testingOfferings.map((offering, index) => (
                      <div key={index} className="space-y-4">
                        <h3 className="text-lg md:text-xl font-semibold text-white mb-4">
                          {offering.title}
                        </h3>
                        <ul className="space-y-2">
                          {offering.items.map((item, itemIndex) => (
                            <li key={itemIndex} className="flex items-start">
                              <div className="w-2 h-2 bg-teal-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                              <span className="text-gray-300 text-sm md:text-md">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Testing Types Section */}
              <div className="pt-10">
                <TestingTypesAccordion />
              </div>
            </div>

            {/* Skills and Competencies */}
            <div className="pt-10 px-4 md:px-10">
              <h2 className="text-lg md:text-2xl font-bold text-gray-800 pt-10">
                  Test Automation Tools We Used
              </h2>
              <p className="px-4 pt-4 px-8 py-3 rounded-lg font-semibold transition-colors">
                  <span className="bg-gray-800 text-white px-2 py-1 rounded">Automated UI testing tools</span>
              </p>
              <img className="px-4 pt-4" src="/logos/Automation.png" alt="Mobile" />
              <p className="px-4 pt-4 px-8 py-3 rounded-lg font-semibold transition-colors">
                  <span className="bg-gray-800 text-white px-2 py-1 rounded">API Testing Tools</span>
              </p>
              <img className="px-4 pt-4" src="/API-Testing.png" alt="Mobile" />
              <p className="px-4 pt-4 px-8 py-3 rounded-lg font-semibold transition-colors">
                  <span className="bg-gray-800 text-white px-2 py-1 rounded">DevOps</span>
              </p>
              <img className="px-4 pt-4" src="/logos/Devops.png" alt="Mobile" />
            </div>

            <div>
              <CooperationModelsAccordion />
            </div>

            <div className="px-4 md:px-10 py-20 text-center">
                <h2 className="inline-block uppercase tracking-wider text-gray-800 font-semibold bg-gray-200 px-2 text-center">How we do</h2>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 text-center pt-4">
                    Our Testing Service Options
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10">
                    <ImageServiceCard
                        imageSrc={"/svg-edited.svg"}
                        title={"Single Round Testing"}
                        services={["For example, we offer acceptance testing and release testing services. These are comprehensive manual testing activities that we perform to ensure your software meets all the specified requirements and is prepared for a successful launch. By conducting meticulous tests, we guarantee that your software is fully compliant, reliable, and ready to go live."]}
                        desc={null}
                    />
                    <ImageServiceCard
                        imageSrc={"/crm.svg"}
                        title={"Continuous Testing During Software Development"}
                        services={["At Edvenswa, we offer a comprehensive range of testing services, including functional, integration, and compatibility testing. We also conduct rigorous testing of new functions, along with exploratory and regression testing that runs in parallel with the software development process. Our dedicated testing experts ensure thorough coverage and adherence to quality standards, enabling you to deliver reliable and high-performing software to your users"]}
                        desc={null}
                    />
                    <ImageServiceCard
                        imageSrc={"/ecommerce.svg"}
                        title={"Continuous Testing During Software Support & Maintenance"}
                        services={["At Edvenswa, we offer comprehensive testing services that include exploratory testing, regression testing, and thorough evaluation of new software features. Our aim is to ensure the availability and seamless functioning of your application throughout its evolution. By conducting meticulous testing, we guarantee that your app performs optimally and meets the highest standards of quality throughout its lifecycle."]}
                        desc={null}
                    />
                </div>
            </div>

            <Footer />
            </div>
        </section>
    );
}

