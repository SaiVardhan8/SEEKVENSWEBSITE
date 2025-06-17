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
            <div className="pt-20 text-center my-10">
                <h2 className="inline-block uppercase tracking-wider text-gray-800 font-semibold bg-gray-200 px-2">
                Application Services
                </h2><br/>
                <h2 className="inline-block uppercase tracking-wider text-gray-800 font-semibold px-2 text-Center text-4xl py-6" >End-to-End Application Services</h2>
                <br />
                <h3 className="inline-block tracking-wider text-gray-500 font-semibold px-2 text-Center" >Enable consistent growth and competitiveness via IT</h3>
                <img className="px-6 pt-10" src="/cover-pic-application-services-1.svg" alt="" />
            </div>

            <div className='pl-0'>
                <Records
                    title="Edvenswa's Concept of Application Services"
                    items={testingTypes}
                    defaultExpandedId={1}
                />
            </div>

            <div className="px-10 py-10">
                <h2 className="text-4xl font-bold text-gray-800 mb-8 pt-4">Application Services We Offer</h2>
                <h2 className="text-2xl font-bold text-gray-800 mb-4 pt-4">1. Application Development</h2>
                <h2 className="text-xl text-gray-500 mb-8 pt-4">
                    We design and deliver web, mobile and cloud business applications of different complexity and for various needs. In the process, we pay special attention to their flexibility, security, speed and integration potential. The success of our software comes from:
                </h2>

                <div className='grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10'>
                    <ImageServiceCard
                    imageSrc={"/svg-edited.svg"}
                    title={"The Actual Value To Business"}
                    services={[
                        "We thoroughly study all critical business needs and the future application context, make appropriate architecture and technology choices to build the solution that answers the specific requirements of your business."
                    ]}
                    desc={null}
                    />
                    <ImageServiceCard
                    imageSrc={"/crm.svg"}
                    title={"Stable Work & Undemanding Support"}
                    services={[
                        "We write loose-coupled and readable code to keep it easy to test, maintain, and upgrade."
                    ]}
                    desc={null}
                    />
                    <ImageServiceCard
                    imageSrc={"/ecommerce.svg"}
                    title={"High Quality & Timely Releases"}
                    services={[
                        "We aren't just ISO 9001-certified - we have our own Quality Management System that streamlines our software development processes and allows us to provide reliable solutions within the established deadline."
                    ]}
                    desc={null}
                    />
                    <ImageServiceCard
                    imageSrc={"/ecommerce.svg"}
                    title={"Agile Delivery of New Features"}
                    services={[
                        "We employ DevOps, Continuous Delivery and Continuous Integration practices, automated testing and deployment tools. Thus, we ensure constant delivery of releasable solution (implementing new features as often as 1-2 times a week), without system freezes and with reduced code errors."
                    ]}
                    desc={null}
                    />
                </div>
            </div>

            <div className="px-10 py-10">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 pt-4">2. Application Management</h2>
                <h2 className="text-xl text-gray-500 mb-8 pt-4">
                    We can take responsibility for the management of your applications ensuring its increased business flexibility and optimized IT costs. With latest process management practices, our team will maintain and monitor your application servers and databases taking care of their enhanced performance, sustainability, stability and keeping them in sync with current business needs. The list of our application management services includes but is not limited to:
                </h2>

                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10'>
                    <ImageServiceCard
                    imageSrc={"/svg-edited.svg"}
                    title={"Remote Application Monitoring & Performance Management"}
                    services={[
                        "We take over the continuous remote diagnostics of your critical applications.",
                        "We identify problems, share detailed info on the causes, and recommend improvements.",
                        "We track performance, transaction integrity, data consistency, server failures, and more."
                    ]}
                    desc={null}
                    />
                    <ImageServiceCard
                    imageSrc={"/crm.svg"}
                    title={"Remote Application Support"}
                    services={[
                        "We help with incident resolution, minor-to-major modifications, and app configuration management.",
                        "We offer advice on optimization activities for evolving business needs."
                    ]}
                    desc={null}
                    />
                    <ImageServiceCard
                    imageSrc={"/ecommerce.svg"}
                    title={"Help Desk"}
                    services={[
                        "Our 24/7 help desk becomes a single point of contact for your users.",
                        "We receive and manage service requests and incidents via email, phone, chat, tickets, and more."
                    ]}
                    desc={null}
                    />
                    <ImageServiceCard
                    imageSrc={"/svg-edited.svg"}
                    title={"Design & Implementation of the Continuous Delivery (CD) Pipeline"}
                    services={[
                        "We design and implement CD pipelines to automate and integrate development, testing, and deployment.",
                        "This enables fast and efficient delivery of new application features using DevOps/CD best practices."
                    ]}
                    desc={null}
                    />
                </div>
            </div>


            <div className=" px-10 py-10">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 pt-4" >3. Application Modernization</h2>
                <h2 className="text-xl text-gray-500 mb-8 pt-4">Our team implements modernization of legacy applications to increase their efficiency and incorporate them better into a modern enterprise IT strategy. We support a wide range of ‘revival’ activities and scale them according to your business needs.</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div>
                        <div className='pl-6 pt-8 flex items-start gap-2 text-md font-medium text-gray-500'>
                            <CircleCheck className="text-teal-500 mt-1 w-8 h-8 flex-shrink-0" />
                            <p>Re-hosting – moving an entire application from the on-premises or the old cloud infrastructure to the new cloud without significant modifications and changes in code.</p>
                        </div>

                        <div className='pl-6 pt-8 flex items-start gap-2 text-md font-medium text-gray-500'>
                            <CircleCheck className="text-teal-500 mt-1 w-8 h-8 flex-shrink-0" />
                            <p>Re-platforming – moving a part or an entire application to the cloud with small optimizations and upgrades to leverage such cloud capabilities as automated performance scaling and improved resilience</p>
                        </div>

                        <div className='pl-6 pt-8 flex items-start gap-2 text-md font-medium text-gray-500'>
                            <CircleCheck className="text-teal-500 mt-1  w-8 h-8 flex-shrink-0" />
                            <p>Re-architecting – changing an application’s architecture and design to make it more scalable, flexible, and integration-friendly or to allow for simplified app maintenance and streamlined testing and deployment of further upgrades.</p>
                        </div>

                        <div className='pl-6 pt-8 flex items-start gap-2 text-md font-medium text-gray-500'>
                            <CircleCheck className="text-teal-500 mt-1  w-8 h-8 flex-shrink-0" />
                            <p>Re-engineering – redesigning certain application components, updating certain aspects (e.g., performance, functionality) or introducing new elements to an already existing system.</p>
                        </div>
                    </div>
                    <div>
                        <div className='pl-6 pt-8 flex items-start gap-2 text-md font-medium text-gray-500'>
                            <CircleCheck className="text-teal-500 mt-1  w-8 h-8 flex-shrink-0" />
                            <p>Re-coding – rewriting legacy applications on PowerBuilder, Delphi, VB, C++, etc. and outdated versions of Java, .NET, PHP and Python with modern technologies and tools.</p>
                        </div>

                        <div className='pl-6 pt-8 flex items-start gap-2 text-md font-medium text-gray-500'>
                            <CircleCheck className="text-teal-500 mt-1  w-8 h-8 flex-shrink-0" />
                            <p>Closely cooperate with the customer (IT department, other concerned employees) and third-party vendors to get comprehensive info on the application under modernization.</p>
                        </div>

                        <div className='pl-6 pt-8 flex items-start gap-2 text-md font-medium text-gray-500'>
                            <CircleCheck className="text-teal-500 mt-1  w-8 h-8 flex-shrink-0" />
                            <p>Meticulously extract business requirements from existing software applications.</p>
                        </div>

                        <div className='pl-6 pt-8 flex items-start gap-2 text-md font-medium text-gray-500'>
                            <CircleCheck className="text-teal-500 mt-1  w-8 h-8 flex-shrink-0" />
                            <p>Analyze the infrastructure, identify all code dependencies and component integrations.</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className=" px-10 py-10">
                <section className="px-6 md:px-16 py-10 bg-white">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4 pt-4">
                    4. Application Integration
                    </h2>
                    <p className="text-gray-600 text-lg leading-relaxed mb-10">
                    We can transform multiple independent applications in your IT environment into one seamlessly working system, enhancing efficiency and improving user experience. To ensure successful integration, we leverage our extensive experience with systems and applications of various complexities, scales, and technology stacks.
                    </p>

                    <div className="space-y-6">
                    {/* Card 1 */}
                    <div className="bg-gray-50 p-6 rounded-md shadow-sm flex items-start gap-6 shrink-0">
                        <div className="text-teal-600 text-4xl pr-10">
                            <Image src="/pattern.svg" alt="" width={100} height={100}/>
                        </div>
                        <div>
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">
                            Select an integration pattern that answers the current needs and a future strategy of your business
                        </h3>
                        <p className="text-gray-600">
                        We have a strong record in various integration approaches – point-to-point service-oriented architecture (SOA), enterprise service bus (ESB), shared database (for specific cases) – and can make up an integration solution that allows for your maximum profit.
                        </p>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-gray-50 p-6 rounded-md shadow-sm flex items-start gap-6 shrink-0">
                        <div className="text-teal-600 text-4xl">
                            <Image src="/integration-risks-1.svg" alt=""  width={100} height={100}/>
                        </div>
                        <div>
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">    
                        Pay due attention to specific integration risks
                        </h3>
                        <p className="text-gray-600">
                        We make sure the integrated system offers appropriate response time, security level, data quality.
                        </p>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-gray-50 p-6 rounded-md shadow-sm flex items-start gap-6 shrink-0">
                        <div className="text-teal-600 text-4xl pr-10">
                        <Image src="/integration-process-1.svg" alt="" width={100} height={100} />
                        </div>
                        <div>
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">                            
                        Cover the end-to-end integration process
                        </h3>
                        <p className="text-gray-600">
                        We design integration architecture, implement the solution, modernize your legacy applications to allow their smooth work in the new environment, provide a comprehensive testing coverage at the system and component level, as well as offer further integration and support services.
                        </p>
                        </div>
                    </div>
                    </div>
                </section>

            </div>

            <div className="px-10 py-5">
                <h2 className="text-2xl font-bold text-gray-800 mb-2 pt-4" >5. Application Security Services</h2>
                <h2 className="text-xl text-gray-500 mb-4 pt-4">Our security experts can assist enterprises in making their applications resistant to security threats.</h2>
                <div>
                    <div className='pl-6 pt-6 flex items-start gap-2 text-md font-medium text-gray-500'>
                        <CircleCheck className="text-teal-500 mt-1 w-6 h-6 flex-shrink-0" />
                        <p>Being ISO 27001-certified, we adhere to all security principles and help you stay compliant with strict industry-specific security requirements, such as HIPAA, GDPR, PCI DSS, etc.</p>
                    </div>

                    <div className='pl-6 pt-6 flex items-start gap-2 text-md font-medium text-gray-500'>
                        <CircleCheck className="text-teal-500 mt-1 w-6 h-6 flex-shrink-0" />
                        <p>We help you to compile security requirements as well as recommend a resilient app design pattern that will be able to address potential security risks.</p>
                    </div>

                    <div className='pl-6 pt-6 flex items-start gap-2 text-md font-medium text-gray-500'>
                        <CircleCheck className="text-teal-500 mt-1  w-6 h-6 flex-shrink-0" />
                        <p>We implement continuous security monitoring to make sure your applications remain protected and reliable and timely identify the need for security upgrade to answer ever-evolving cyberthreats.</p>
                    </div>

                    <div className='pl-6 pt-6 flex items-start gap-2 text-md font-medium text-gray-500'>
                        <CircleCheck className="text-teal-500 mt-1  w-6 h-6 flex-shrink-0" />
                        <p>We investigate security flaws of your application employing white box (with code audit) testing or black box testing (without access to application code) and provide a report with recommendations on overcoming found vulnerabilities.</p>
                    </div>
                </div>
            </div>

            <div className="px-10 py-10">
                <h2 className="text-2xl font-bold text-gray-800 mb-2 pt-4" >6. Application Testing</h2>
                <h2 className="text-xl text-gray-500 mb-2 pt-4">We perform comprehensive manual and automated testing (vital for Continuous Delivery) for every stage of the application life cycle (implementation, deployment, support and evolution) to timely identify potential risks and verify that your enterprise solutions work correctly and correspond to the established quality requirements. We ensure comprehensive checking of your application with multiple types of testing, including:</h2>
                <div>
                    <div className='pl-6 pt-6 flex items-start gap-2 text-md font-medium text-gray-500'>
                        <CircleCheck className="text-teal-500 mt-1 w-6 h-6 flex-shrink-0" />
                        <p>Functional Testing</p>
                    </div>

                    <div className='pl-6 pt-2 flex items-start gap-2 text-md font-medium text-gray-500'>
                        <CircleCheck className="text-teal-500 mt-1 w-6 h-6 flex-shrink-0" />
                        <p>Performance Testing</p>
                    </div>

                    <div className='pl-6 pt-2 flex items-start gap-2 text-md font-medium text-gray-500'>
                        <CircleCheck className="text-teal-500 mt-1  w-6 h-6 flex-shrink-0" />
                        <p>Usability Testing</p>
                    </div>

                    <div className='pl-6 pt-2 flex items-start gap-2 text-md font-medium text-gray-500'>
                        <CircleCheck className="text-teal-500 mt-1  w-6 h-6 flex-shrink-0" />
                        <p>Integration Testing</p>
                    </div>

                    <div className='pl-6 pt-2 flex items-start gap-2 text-md font-medium text-gray-500'>
                        <CircleCheck className="text-teal-500 mt-1  w-6 h-6 flex-shrink-0" />
                        <p>Compatibility Testing</p>
                    </div>
                </div>
            </div>
            <ContactForm />
            <Footer />
            </div>
        </section>
    );
}

