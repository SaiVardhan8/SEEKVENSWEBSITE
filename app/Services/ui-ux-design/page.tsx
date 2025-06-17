"use client"
import React from 'react';
import NavigationMenu from '@/components/NavigationMenu';
import Footer from '@/components/Footer';
import { CircleCheck } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import {ServiceCard} from '@/components/Card';



export default function Business() {
    return (
        <section>
            <NavigationMenu />
            <div>
            <div className="pt-20 text-center my-10 justify-center">
                <h2 className="inline-block uppercase tracking-wider text-gray-800 font-semibold bg-gray-200 px-2">
                UI/UX Design
                </h2><br/>
                <h2 className="inline-block uppercase tracking-wider text-gray-800 font-semibold px-2 text-Center text-6xl py-6" >Web Design Services</h2>
                <br />
                <h3 className="inline-block tracking-wider text-gray-500 font-semibold px-2 text-Center" >Enable consistent growth and competitiveness via IT</h3>
                <img className="px-6 pt-10 mx-auto pb-5" src="/UI_Ux_image.png" alt="" />
                <h3 className="inline-block tracking-wider text-gray-500 font-semibold px-2 pt-10 text-xl">Web design services comprise the processes of user interface (UI) and user experience (UX) design of any web-based solution. In each of its web design projects, Edvenswa shrewdly balances the technology, visual aesthetics and business objectives, bringing you fast-loading, impactful and high-converting online experiences.</h3>
            </div>

            <div className="px-10 py-5">
            <h2 className="inline-block uppercase tracking-wider text-gray-500 font-semibold bg-gray-200 px-2">Why Us</h2>
                <h2 className="text-4xl font-bold text-gray-800 mb-2 pt-4" >Why Edvenswa</h2>
                <div>
                    <div className='pl-6 pt-6 flex items-start gap-2 text-md font-medium text-gray-500'>
                        <CircleCheck className="text-teal-500 mt-1 w-6 h-6 flex-shrink-0" />
                        <p>UI and UX design teams with years of practical experience.​</p>
                    </div>

                    <div className='pl-6 pt-2 flex items-start gap-2 text-md font-medium text-gray-500'>
                        <CircleCheck className="text-teal-500 mt-1 w-6 h-6 flex-shrink-0" />
                        <p>Responsive and performance-driven design.</p>
                    </div>

                    <div className='pl-6 pt-2 flex items-start gap-2 text-md font-medium text-gray-500'>
                        <CircleCheck className="text-teal-500 mt-1  w-6 h-6 flex-shrink-0" />
                        <p>Focus on conversions.</p>
                    </div>

                    <div className='pl-6 pt-2 flex items-start gap-2 text-md font-medium text-gray-500'>
                        <CircleCheck className="text-teal-500 mt-1  w-6 h-6 flex-shrink-0" />
                        <p>Adherence to SEO and, if requested, WCAG2 regulations.</p>
                    </div>

                    <div className='pl-6 pt-2 flex items-start gap-2 text-md font-medium text-gray-500'>
                        <CircleCheck className="text-teal-500 mt-1  w-6 h-6 flex-shrink-0" />
                        <p>Well-established agile processes.</p>
                    </div>
                </div>
            </div>

            <div className='px-10 py-6'>
                <h2 className='text-3xl font-bold text-gray-800 pb-5'>Perks of Web Design With Edvenswa</h2>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-16 mt-10 px-10 '>
                    <ServiceCard
                        icon={"Star"}
                        title={"Competitive Design"}
                        services={["We combine your brand style and the latest web design trends, relying on the data gathered through rival company analysis, market studies and user research. This approach allows us to deliver one-of-a-kind and highly competitive designs that strengthen your brand identity, reflect brand’s values and support your marketing goals."]}
                        desc={null}
                    />
                    <ServiceCard
                        icon={"Star"}
                        title={"Focus on Your Business Objectives"}
                        services={["When working on a design of a website or web portal, our team always targets your specific marketing and customer service objectives. We establish productive cooperation with the stakeholders to understand your business processes and deliver a design that will empower your individual conversion strategy."]}
                        desc={null}
                    />
                    <ServiceCard
                        icon={"Star"}
                        title={"Tailored To Your Target Audience"}
                        services={["We perform in-depth analysis of your users' expectations at the very start of the project. The data we use for tailoring your visuals is gained from usability studies (in case of a web solution in development) or comprehensive UX and UI audit (in case of an already developed web solution)."]}
                        desc={null}
                    />
                </div>
            </div>

            <div className=" px-10 py-10">
                <h2 className="text-4xl font-bold text-gray-800 mb-8 pt-4">Our Web Design Service Options</h2>
                <h2 className='text-xl text-gray-500 mb-8'>
                While providing the option of one-off web design, we also suggest continuous design support services that enable non-stop evolution of your ever-growing web solution. Working in close cooperation with your team, we gradually introduce improvements and changes based on regular user surveys and A/B testing, thus ensuring superior user experience.
                </h2>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-16 mt-10 px-10 pt-4'>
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

            <ContactForm />
            <Footer />
            </div>
        </section>
    );
}

