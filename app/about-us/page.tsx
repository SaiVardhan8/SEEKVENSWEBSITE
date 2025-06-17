"use client"
import React from 'react';
import NavigationMenu from '@/components/NavigationMenu';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import PageMetadata from '@/components/PageMetaData';
import Image from 'next/image';
export default function AboutUs() {
    return (
        <section>
            <NavigationMenu />
            <PageMetadata 
        title="About-us - Edvenswa Enterprises Website"
        description="Edvenswa Enterprises"
        keywords="Edvenswa Enterprises Software solutions, artificial intelligence, machine learning, business transformation, Edvenswa, AI consulting, enterprise AI"
        ogUrl="/"
        canonicalUrl="/"
      />
            <section className="h-screen flex flex-col items-center justify-center bg-white text-white text-3xl pb-20 px-4">
                <div className="py-4 text-center w-full">
                    <h2 className="uppercase tracking-wider text-gray-500 font-semibold">
                        <span className="bg-gray-200 px-4 py-2 text-gray-800 text-lg md:text-xl font-bold">ABOUT US</span>
                    </h2>
                </div>

                <div className="w-full h-64 md:h-96 relative bg-gray-200">
        <Image 
          src="/about-us.jpg" 
          alt="Edvenswa Team in Office" 
          layout="fill" 
          objectFit="cover"
          priority
        />
      </div>

                <div className="text-center mt-4">
                    <h2 className="text-2xl md:text-3xl text-black">
                        Driven by Empathy. Powered by Passion.
                    </h2>
                </div>
            </section>

            <div className="mb-0 pb-0">
                <div className="flex flex-col md:flex-row gap-6 items-start container mx-auto py-8 px-4 pb-20">
                    <div className="w-full md:w-1/2 md:pr-10">
                        <h2 className="text-xl md:text-2xl font-bold mb-4">Edvenswa Tech</h2>
                        <p className="text-gray-700 text-sm md:text-base">
                            Edvenswa Tech excels in delivering cutting-edge IT services to diverse industries.
                            Specializing in custom software and web development, mobile apps, digital marketing,
                            and IT consulting, we are a trusted partner for startups and enterprises.
                            Our focus on rapid prototyping and scalable solutions accelerates corporate innovation and business growth.
                            Edvenswa offers services such as UI/UX design, application integration, mobile app development, and cloud services.
                        </p>
                    </div>
                    <div className="w-full md:w-1/2 flex items-center justify-center">
                        <img src="/rpa-concept-with-blurry-hand-touching-screen-min-3-1024x683.jpg" 
                            alt="RPA Concept" 
                            className="w-full h-auto md:w-80 md:h-52 object-cover rounded-full shadow"
                        />
                    </div>
                </div>

                <div className="flex flex-col md:flex-row gap-6 items-start container mx-auto py-8 px-4 pb-20">
                    <div className="w-full md:w-1/2 flex items-center justify-center md:pr-10">
                        <img src="/istockphoto-170961882-612x612-1.jpg" 
                            alt="RPA Concept" 
                            className="w-full h-auto md:w-80 md:h-52 object-cover rounded-full shadow"
                        />
                    </div>
                    <div className="w-full md:w-1/2">
                        <h2 className="text-xl md:text-2xl font-bold mb-4">Edvenswa EPC</h2>
                        <p className="text-gray-700 text-sm md:text-base">
                            At Edvenswa EPC, we provide top real estate services in India, 
                            specializing in Engineering, Procurement, and Construction (EPC). 
                            We focus on delivering affordable, high-quality homes built on integrity, 
                            innovation, and efficiency. We aim to enhance living standards in Tier-2 
                            and Tier-3 cities with thoughtfully designed housing solutions tailored to the needs of these growing communities.
                        </p>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row gap-6 items-start container mx-auto py-8 px-4 pb-20">
                    <div className="w-full md:w-1/2 md:pr-10">
                        <h2 className="text-xl md:text-2xl font-bold mb-4">Healthcare</h2>
                        <p className="text-gray-700 text-sm md:text-base">
                            Healthcare, our passion-driven venture into Ayurveda, blends traditional wisdom with modern scientific approaches. 
                            Partnering with Edvenswa Tech, we incorporate cutting-edge technology to shape the vision and operations of Ayurveda hospitals. 
                            Our emphasis on research, education, and patient-centric care underscores our commitment to a holistic approach, focusing on mind, body, 
                            and spirit balance. We envision integrating Ayurveda into mainstream healthcare, contributing to people’s overall well-being.
                        </p>
                    </div>
                    <div className="w-full md:w-1/2 flex items-center justify-center">
                        <img src="/20160813043340-Healthcare-1024x683.webp" 
                            alt="Healthcare Concept" 
                            className="w-full h-auto md:w-80 md:h-52 object-cover rounded-full shadow"
                        />
                    </div>
                </div>

                {/* <div className="flex flex-col md:flex-row gap-6 items-start container mx-auto py-8 px-4 pb-20">
                    <div className="w-full md:w-1/2 flex items-center justify-center md:pr-10">
                        <img src="/pexels-photo-7412094.webp" 
                            alt="Tech Concept" 
                            className="w-full h-auto md:w-80 md:h-52 object-cover rounded-full shadow"
                        />
                    </div>
                    <div className="w-full md:w-1/2">
                        <h2 className="text-xl md:text-2xl font-bold mb-4">Edvenswa Tech</h2>
                        <p className="text-gray-700 text-sm md:text-base">
                            Edvenswa Tech excels in delivering cutting-edge IT services to diverse industries.
                            Specializing in custom software and web development, mobile apps, digital marketing,
                            and IT consulting, we are a trusted partner for startups and enterprises.
                            Our focus on rapid prototyping and scalable solutions accelerates corporate innovation and business growth.
                            Edvenswa offers services such as UI/UX design, application integration, mobile app development, and cloud services.
                        </p>
                    </div>
                </div> */}
            </div>
            <div className='px-4'>
                <ContactForm />
            </div>
                <Footer />
        </section>
    );
}
