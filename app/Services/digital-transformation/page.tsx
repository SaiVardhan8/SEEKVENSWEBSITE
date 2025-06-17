"use client"
import React from 'react';
import Link from 'next/link';
import NavigationMenu from '@/components/NavigationMenu';
import Footer from '@/components/Footer';
import {ImageServiceCard} from '@/components/CardWithImage';
import TestingTypesAccordion from '@/components/ExpandableSections';
import CooperationModelsAccordion from '@/components/Cooperation_Models';
import Records from '@/components/ExpandableSectionReusable';
import Image from 'next/image';
import {ServiceCard} from '@/components/Card';


export default function Business() {
    return (
        <section>
            <NavigationMenu />
            <div>
            <div className="relative w-full h-[60vh] md:h-screen bg-gradient-to-b from-[#52B7B7] to-white border-b-2 border-gray-200">
                <div className="w-full md:w-[38%] pt-20 px-4 md:pl-8">
                    <p className="text-3xl md:text-5xl font-bold">End-to-End Digital Transformation Services​</p>
                    <p className="pt-5 text-sm md:text-lg font-normal">From Strategy To Action</p>
                    <p className="pt-8 pb-8 text-xs md:text-md font-normal text-teal">
                        Digital transformation is the process of planning and executing an individual business strategy for digital adoption. Medium and large enterprises partner with Edvenswa to find improvement opportunities in their business processes and launch digital transformation.
                    </p>
                    <Link href="/contact-us" className="inline-block bg-teal-500 text-white px-4 py-2 rounded text-sm md:text-base">
                        Get in touch
                    </Link>
                </div>
            </div>

            {/* Digital Transformation Section */}
            <div className="px-4 py-10">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 pb-5 pt-10">
                    See How We Can Apply Digital Transformation for You
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-16 mt-10">
                    <ServiceCard
                        icon={"Star"}
                        title={"Customer Experience Transformation"}
                        services={[
                            "Immersive digital experience: AR-powered apps, 3D modeling, live video integration",
                            "IoT-assisted in-store experience: smart shelves, personalized navigation",
                            "Programmatic advertising tools"
                        ]}
                        desc={
                            "We craft digital engagement programs with multitouch journeys that strengthen customer loyalty, boost market presence, and sustain businesses even during crises."
                        }
                    />

                    <ServiceCard
                        icon={"Star"}
                        title={"Customer Service Transformation"}
                        services={[
                            "IoT-enabled remote servicing",
                            "Multi-channel customer service desk",
                            "AI for task automation and data insights",
                            "Intelligent chatbots"
                        ]}
                        desc={
                            "We enable proactive, helpful, and fast digital customer service through automation, AI, and omnichannel support—forming the foundation of lasting customer loyalty."
                        }
                    />

                    <ServiceCard
                        icon={"Star"}
                        title={"Supply Chain Transformation"}
                        services={[
                            "No-touch supply chain planning",
                            "Ad-hoc demand forecasting",
                            "E-procurement",
                            "Dynamic pricing",
                            "RFID-based warehouse management",
                            "Multichannel order management",
                            "Robotic process automation",
                            "Blockchain-based traceability"
                        ]}
                        desc={"We redesign supply chains to be faster, more flexible, and risk-resilient by applying digital tools across all areas of supply chain management."}
                    />
                    <ServiceCard
                        icon={"Star"}
                        title={"Corporate Finance Transformation"}
                        services={[
                            "Automation of financial processes",
                            "AI-powered data analysis",
                            "In-house banking automation (POBO/ROBO/COBO)",
                            "Blockchain-based recordkeeping"
                        ]}
                        desc={"We help digitalize up to 90% of finance tasks, significantly reducing time and cost while improving data accuracy."}
                    />
                    <ServiceCard
                        icon={"Star"}
                        title={"Workforce Transformation"}
                        services={[
                            "Document lifecycle automation",
                            "Low-code app creation",
                            "Digital team workspaces",
                            "Secure remote work environment",
                            "E-learning tools",
                            "API-driven integrations"
                        ]}
                        desc={"We empower employees with digital tools for automation, collaboration, and secure remote work to boost productivity and flexibility."}
                    />
                    <ServiceCard
                        icon={"Star"}
                        title={"Manufacturing Transformation"}
                        services={[
                            "Sensor-based preventive maintenance",
                            "Digital twins for simulations",
                            "Connected workforce",
                            "Product quality control"
                        ]}
                        desc={"We implement Industry 4.0 technologies to increase manufacturing efficiency, quality, and oversight through smart systems and automation."}
                    />
                    <ServiceCard
                        icon={"Star"}
                        title={"Healthcare Transformation"}
                        services={[
                            "Telemedicine solutions",
                            "Wearable IoT for health tracking",
                            "RFID-based inventory",
                            "Medical image analysis",
                            "VR-based training & treatment",
                            "Digital patient engagement tools"
                        ]}
                        desc={"We enable remote and tech-enabled healthcare delivery, helping institutions improve care quality and reach across distances."}
                    />
                    <ServiceCard
                        icon={"Star"}
                        title={"Financial Service Transformation"}
                        services={[
                            "Automated omnichannel servicing",
                            "Intelligent risk assessments",
                            "AI-driven client interactions",
                            "Decentralized finance",
                            "Advanced identity and access management",
                            "Scalable infrastructure",
                            "Open APIs for service innovation"
                        ]}
                        desc={"We drive agility in BFSI through automation, AI, and modern infrastructure to help financial institutions scale and adapt."}
                    />
                </div>
            </div>
            
            {/* second section */}
            <div className="px-4 py-10">
                <h2 className="inline-block uppercase tracking-wider text-gray-800 font-semibold bg-gray-200 px-2">
                How WE Do
                </h2>
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 pt-10">How We Unfold Digital Transformation</h2>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-800 pb-5 pt-5">
                        1. In-depth Investigation of the Current Business State
                    </h2>
                    <h3 className="text-lg md:text-xl font-semibold text-gray-600 pb-2">At this step, we:</h3>
                    <ul className="list-disc list-inside text-gray-500 space-y-2 ml-5 text-sm md:text-md">
                        <li>Get an overall business picture: size, geographical presence, major processes, business model(s), product/service lines, supply chains, finance.</li>
                        <li>Find out business goals and a planned roadmap for further company development. As the vision of different stakeholders may differ, we consolidate the opinions and ultimately advise on how the strategy may be tuned in view of digital transformation.</li>
                        <li>Define business areas subject to transformation and study them thoroughly using business process assessment, interviews, problems/goals decomposition, value stream mapping.</li>
                    </ul>

                    <h3 className="text-xl font-semibold text-gray-600 pt-6 pb-2">Identify areas of waste:</h3>
                    <ul className="list-disc list-inside text-gray-500 space-y-2 ml-5">
                        <li>Time and energy waste for manual, repetitive, excessive activities.</li>
                        <li>Defects in end products or processes and costs associated with their correction.</li>
                        <li>Irrational use of assets or space.</li>
                        <li>Miscommunication, poorly coordinated activities between employees.</li>
                        <li>Wasted data.</li>
                    </ul>
                </div>

                <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-800 pb-5 pt-10">
                        2. Digital Transformation Strategy
                    </h2>
                    <h3 className="text-xl font-semibold text-gray-600 pb-2">At this step, we:</h3>
                    <ul className="list-disc list-inside text-gray-500 space-y-2 ml-5">
                        <li>Set up long-term digital transformation goals.</li>
                        <li>Prioritize goals based on the expected impact and urgency.</li>
                        <li>Plan a sequence of manageable initiatives taken to achieve the goals.</li>
                        <li>Appraise each initiative in terms of cost, time, and manpower requirements. </li>
                    </ul>
                </div>

                <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-800 pb-5 pt-10">
                    3. Digital Transformation Strategy

                    </h2>
                    <h3 className="text-xl font-semibold text-gray-600 pb-2">We help with:</h3>
                    <ul className="list-disc list-inside text-gray-500 space-y-2 ml-5">
                        <li>IT infrastructure transformation to reduce costs and enable technology-driven innovation.</li>
                        <li>Implementation of new software aimed to bring the required improvements to business processes.</li>
                        <li>Transformation of existing software solutions to align them with the current business needs, make more maintainable and user-friendly.</li>
                        <li>Integration of business systems internally and with third-party apps and services.</li>
                        <li>Setup of data analytics of the required complexity, from descriptive data analysis to data science.</li>
                        <li>Digital testing tailored specifically to digital transformation projects and covering end-to-end functional, integration, performance, security, usability, and data migration testing.</li>
                    </ul>
                </div>

                <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-800 pb-5 pt-10">
                        4. Risk Mitigation
                    </h2>
                    <h3 className="text-xl font-semibold text-gray-600 pb-2">Throughout the entire digital transformation, we control the risks of:</h3>
                    <ul className="list-disc list-inside text-gray-500 space-y-2 ml-5">
                        <li>Operational complexity that leads to user-unfriendliness in apps or overcomplicated processes hard to adopt.</li>
                        <li>Unresponsiveness or lagging performance of business apps caused by improper architecture.</li>
                        <li>Vulnerabilities in a cybersecurity system.</li>
                        <li>Data leakage or data confidentiality breaches.</li>
                        <li>Non-compliance of digital solutions with sectoral regulations.</li>
                        <li>Cost and time overruns.</li>
                    </ul>
                </div>

                <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-800 pb-5 pt-10">
                        5. Program & Project Management
                    </h2>
                    <h3 className="text-xl font-semibold text-gray-600 pb-2">
                        We concert all the activities planned for digital transformation and help:
                    </h3>
                    <ul className="list-disc list-inside text-gray-500 space-y-2 ml-5">
                        <li>Coordinate multiple autonomous teams.</li>
                        <li>Manage the costs and achieve maximum business value for the given budget.</li>
                        <li>Establish the practice of continuous integration and continuous deployment (CI/CD).</li>
                        <li>Manage delivery deadlines and mitigate possible delays.</li>
                        <li>Report on the digital transformation progress.</li>
                        <li>Tune the digital transformation strategy amid the implementation in case of altering circumstances.</li>
                    </ul>
                </div>


            </div>         

            <div className="px-4 py-10">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 pt-4">
                    Digital Transformation Technologies We Use to Ensure Business Value
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-10">
                    <ImageServiceCard
                    imageSrc={"/digital-transformations/edge-computing.png"}
                    title={"Edge Computing & Low Latency Network"}
                    services={[]}
                    desc={null}
                    />
                    <ImageServiceCard
                    imageSrc={"/digital-transformations/cloud-computing.png"}
                    title={"Cloud Computing"}
                    services={[]}
                    desc={null}
                    />
                    <ImageServiceCard
                    imageSrc={"/digital-transformations/edge-computing.png"}
                    title={"Robotic Process Automation"}
                    services={[]}
                    desc={null}
                    />
                    <ImageServiceCard
                    imageSrc={"/digital-transformations/edge-computing.png"}
                    title={"Machine & Deep Learning"}
                    services={[]}
                    desc={null}
                    />
                    <ImageServiceCard
                    imageSrc={"/digital-transformations/edge-computing.png"}
                    title={"Natural Language Processing"}
                    services={[]}
                    desc={null}
                    />
                    <ImageServiceCard
                    imageSrc={"/digital-transformations/cloud-computing.png"}
                    title={"Image Analysis"}
                    services={[]}
                    desc={null}
                    />
                    <ImageServiceCard
                    imageSrc={"/digital-transformations/edge-computing.png"}
                    title={"Artificial Intelligence & Data Science"}
                    services={[]}
                    desc={null}
                    />
                    <ImageServiceCard
                    imageSrc={"/digital-transformations/edge-computing.png"}
                    title={"Internet of Things"}
                    services={[]}
                    desc={null}
                    />
                    <ImageServiceCard
                    imageSrc={"/digital-transformations/edge-computing.png"}
                    title={"Digital Twins"}
                    services={[]}
                    desc={null}
                    />
                    <ImageServiceCard
                    imageSrc={"/digital-transformations/edge-computing.png"}
                    title={"Blockchain"}
                    services={[]}
                    desc={null}
                    />
                    <ImageServiceCard
                    imageSrc={"/digital-transformations/edge-computing.png"}
                    title={"Augmented & Virtual Reality"}
                    services={[]}
                    desc={null}
                    />
                </div>
            </div>


            <div className="px-4 py-10">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 pb-5 pt-10">
                    How Edvenswa Will Create Your Digital Transformation Profit
                </h2>
                <h2 className="text-sm md:text-xl text-gray-500 pb-5 pt-10">
                    Digital transformations are vast in scale and cost. So, before rushing into this experience, you need to understand if the investment will pay off. Below, we describe the most common opportunities created by digital adoption, but surely you will have even more benefits arising from your individual digital transformation strategy.
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mt-10">
                    <ServiceCard
                    icon={"Star"}
                    title={"Increased"}
                    services={[
                        "Asset efficiency",
                        "Labor productivity",
                        "Sales opportunities",
                        "Digital conversions"
                    ]}
                    desc={null}
                    />
                    <ServiceCard
                    icon={"Star"}
                    title={"Reduced"}
                    services={[
                        "Paperwork",
                        "Operational costs",
                        "Machinery downtime",
                        "Order lead time"
                    ]}
                    desc={null}
                    />
                    <ServiceCard
                    icon={"Star"}
                    title={"Improved"}
                    services={[
                        "Product quality control",
                        "Response to demand fluctuations",
                        "Employee satisfaction"
                    ]}
                    desc={null}
                    />
                    <ServiceCard
                    icon={"Star"}
                    title={"Faster"}
                    services={[
                        "Document routing",
                        "Response to demand fluctuations",
                        "Resolution of customer service cases"
                    ]}
                    desc={null}
                    />
                    <ServiceCard
                    icon={"Star"}
                    title={"Transparent"}
                    services={[
                        "Interdepartmental coordination",
                        "Approval procedures",
                        "Business performance metrics"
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

