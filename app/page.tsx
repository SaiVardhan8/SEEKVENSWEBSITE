"use client"
import { Button } from "@/components/ui/button";
import React from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { FaLinkedin, FaTwitter, FaFacebook } from 'react-icons/fa';
import { useState, useEffect } from 'react';
import NavigationMenu from '@/components/NavigationMenu';
import ContactForm from '@/components/ContactForm';
import PageMetadata from '@/components/PageMetaData';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Users, Globe, TrendingUp, Database, Shield, Zap } from "lucide-react";

const SimpleImageSlider = () => {
  const images = [
    { src: "/healtcarebanner.png", alt: "HealthCare" },
    { src: "/technology.jpg", alt: "Edvenswa Tech" },
    { src: "/edvenswa-epc.jpg", alt: "Edvenswa Epc" },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000);

    return () => clearInterval(intervalId);
  }, [images.length]);

  return (
    <div className="absolute w-full h-[75vh] md:h-[85vh] overflow-hidden">
      {/* Slider Images */}
      {images.map((image, index) => (
        <div
          key={index}
          className="absolute w-full h-full transition-transform duration-500 ease-in-out z-10"
          style={{
            transform: `translateX(${100 * (index - currentIndex)}%)`,
          }}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="100vw"
            style={{ objectFit: 'cover' }}
            priority={index === 0}
          />
        </div>
      ))}


      {/* Wave SVG Overlay */}
      <div className="absolute bottom-0 left-0 w-full h-[100px] overflow-hidden leading-[0] z-20">
        <svg
          className="w-full h-full -scale-y-100"  // Flips the wave vertically
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
        >
          <path
            className="fill-white"
            opacity="0.66"
            d="M734,67.3c-45.5,0-77.2-23.2-129.1-39.1c-28.6-8.7-150.3-10.1-254,39.1 
        s-91.7-34.4-149.2,0C115.7,118.3,0,39.8,0,39.8V0h1000v36.5c0,0-28.2-18.5-92.1-18.5C810.2,18.1,775.7,67.3,734,67.3z"
          />
          <path
            className="fill-white"
            opacity="0.33"
            d="M473,67.3c-203.9,88.3-263.1-34-320.3,0C66,119.1,0,59.7,0,59.7V0h1000v59.7 
        c0,0-62.1,26.1-94.9,29.3c-32.8,3.3-62.8-12.3-75.8-22.1C806,49.6,745.3,8.7,694.9,4.7S492.4,59,473,67.3z"
          />
          <path
            className="fill-white"
            d="M766.1,28.9c-200-57.5-266,65.5-395.1,19.5C242,1.8,242,5.4,184.8,20.6
        C128,35.8,132.3,44.9,89.9,52.5C28.6,63.7,0,0,0,0 h1000c0,0-9.9,40.9-83.6,48.1S829.6,47,766.1,28.9z"
          />
        </svg>
      </div>

    </div>
  );
};

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <PageMetadata
        title="Home - Edvenswa Enterprises Website"
        description="Edvenswa Enterprises"
        keywords="Edvenswa Enterprises Software solutions, artificial intelligence, machine learning, business transformation, Edvenswa, AI consulting, enterprise AI"
        ogUrl="/"
        canonicalUrl="/"
      />

      <NavigationMenu />
      <section className="bg-teal-800 text-white py-20 ">
        <div className="container ml-10   max-w-4xl">
          <h1 className="text-5xl font-bold mb-6">
            Unlock the Power of Your <br />Enterprise Data
          </h1>
          <p className="text-xl mb-5">Seek More from Your Data with our expert integration services</p>
          <p className="text-xl mb-8 opacity-90">
            Transform your data infrastructure with Snowflake and Cribl. Streamline, analyze, and optimize your data pipeline for maximum business value. </p>
          <Link className="bg-teal-500 hover:bg-teal-400 text-white px-8 py-3" href="/contact-us" >
            Get Started
          </Link>
        </div>
      </section>
      <section className=" py-16 px-6">
        <div className="container mx-auto max-w-6xl">


          <h2 className="text-3xl font-bold mb-4" >From Complexity to Cohesion: Unifying Data,
            <br /> Security, and AI through Observability</h2>
          <h3 className="text-2xl font-semibold mb-4">Executive Summary </h3>
          <p>As businesses advance their digital transformation, they grapple with surging data volumes, rising security risks, and increasing demands for AI-driven results. For IT teams, leaders, and executives, the challenge is to weave these elements into a cohesive strategy that delivers business value. This first of a three-part series examines how data observability and analytics create a foundation for integrating data, AI, and security, enabling a forward-thinking competency practice.
          </p>
          <h3 className="text-2xl font-semibold mb-4 pt-4">Article 1: Bridging Data, AI, and Security through Observability</h3>
          <p>With global data expected to hit 175 zettabytes by 2025 (IDC), ensuring data quality, security, and reliable AI performance is critical. A competency practice built on data observability and analytics offers a strategic solution to these challenges.
          </p>
          <h4 className="font-semibold mb-4 pt-4">The Intersection of Data, AI, and Security</h4>
          <p>Data powers AI models that enhance customer insights, streamline operations, and improve decisions. However, poor data quality—such as incomplete or inconsistent data—can lead to faulty AI outputs, costing businesses an average of $12.9 million annually (Gartner, 2023). Security breaches that are not uncommon now a days underscore the dangers of unprotected data pipelines. Without proper oversight, vulnerabilities or biases in data pipelines can erode AI trust, risking operational and reputational damage. Aligning data, AI, and security is essential for trust and compliance.
          </p>
          <h4 className="font-semibold mb-4 pt-4">The Power of Data Observability and Analytics</h4>
          <p>Data observability ensures comprehensive visibility into data pipelines, tracking freshness, volume, schema, lineage, and distribution. Unlike traditional monitoring, which focuses on system performance, observability safeguards data integrity and security. Analytics transforms raw data into actionable insights, enabling anomaly detection, AI optimization, and compliance.
          </p>
          <h4 className="font-semibold mb-4 pt-4">From Complexity to Cohesion</h4>
          <p className="mb-4">A competency practice built on observability and analytics delivers:
          </p>
          <ul className="list-disc pl-6 mb-6 text-gray-700">
            <li>
              Data Quality: Ensures accurate, consistent data for reliable AI outcomes,
              avoiding costly errors like flawed retail demand forecasts.
            </li>
            <li>
              Security: Analytics detects unauthorized access or anomalies, minimizing breach risks.
            </li>
            <li>
              Governance: Observability provides audit trails, and analytics supports compliance reporting.
            </li>
          </ul>

          <h4 className="font-semibold mb-4 pt-4">Establishing the Competency Practice</h4>
          <p>This practice unites data, AI, and security by fostering IT collaboration and leveraging observability and analytics for tangible results. IT professionals must master pipeline monitoring tools, while leaders define governance frameworks aligned with business goals like cost savings and customer trust. Platforms like Cribl enable this practice with tools like Cribl Stream for real-time data processing, Cribl Edge for edge observability, and Cribl Search for efficient analytics, reducing costs and complexity.
          </p>
          <h4 className="font-semibold mb-4 pt-4">Conclusion</h4>
          <p>Data observability and analytics form the cornerstone of a competency practice that aligns data, AI, and security, fostering trust and innovation. Part 2 will dive into operationalizing this practice by securing AI-driven pipelines with observability and analytics.</p>

        </div>
      </section>

      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Button className="bg-teal-100 text-teal-800 mb-4">RSA Conference 2025</Button>
              <h3 className="text-3xl font-bold mb-4">RSA Conference 2025 – Thank You for Joining Us</h3>
              <p className="text-gray-600 mb-6">
                We had an incredible time connecting with industry leaders, clients, and partners at the RSA Conference 2025 in San Francisco (April 28 – May 1). Our team at Seekvens.ai showcased the work we did, and we're grateful for the overwhelming interest and engagement.

                <p>Stay tuned as we continue to push the boundaries of intelligent data infrastructure with our valued technology partners.
                </p>
              </p>
              <Button className="bg-teal-600 hover:bg-teal-700">
                View Conference Highlights
              </Button>
            </div>
            <div className="relative">
              <img
                src="/rsa_2025.avif"
                alt="Conference attendees at KSA Conference 2024"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>


      <section className="py-16 px-6 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src="/joinus_pitstop.avif"
                alt="AI technology visualization"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
            <div>
              <div className="bg-blue-100 text-blue-800 mb-4">AI Insights</div>
              <h3 className="text-3xl font-bold mb-4">Join us at Cribl Pit Stop</h3>
              <p className="text-gray-600 mb-6">
                Experience hands-on demonstrations, network with industry experts, and discover the latest innovations in data observability and stream processing.
              </p>
              <Button className="bg-blue-600 hover:bg-blue-700">
                Register Now
              </Button>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 px-6 bg-teal-700 text-white">
        <div className="container  max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-white/20 text-white rounded-full px-4 py-1 mb-6"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-sparkles h-4 w-4 mr-2"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path><path d="M5 3v4"></path><path d="M19 17v4"></path><path d="M3 5h4"></path><path d="M17 19h4"></path></svg><span className="text-sm font-semibold">Major Event</span></div>

              <h3 className="text-3xl font-bold mb-4">Cribl Conference 2025</h3>
              <p className="opacity-90 mb-6">
                Join us at Cribl Con 2025, the premier event for data observability and stream processing. Connect with industry experts, discover cutting-edge solutions, and shape the future of data infrastructure.
              </p>

              <div className="bg-teal-700 text-white p-6 rounded-lg space-y-4 max-w-sm">
                <div className="flex  space-x-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-teal-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13 21.314l-4.657-4.657a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>National Harbor, MD</span>
                </div>

                <div className="flex items-center space-x-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-teal-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3M16 7V3M4 11h16M5 20h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v11a2 2 0 002 2z" />
                  </svg>
                  <span>October 13–15, 2025</span>
                </div>

                <button className="bg-white text-teal-800 px-5 py-2 rounded-lg font-medium flex items-center space-x-2 hover:bg-teal-100 transition">
                  <span>Schedule a Meeting</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

            </div>
            <div className="relative">
              <img
                src="/cribl_conference2025.avif"
                alt="CxO Conference attendees"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src="leap.avif"
                alt="LEAP Program team collaboration"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
            <div>
              <div className="inline-flex items-center bg-teal-700/50 text-teal-1000 rounded-full px-4 py-1 mb-6"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-sparkles h-4 w-4 mr-2"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path><path d="M5 3v4"></path><path d="M19 17v4"></path><path d="M3 5h4"></path><path d="M17 19h4"></path></svg><span className="text-sm font-semibold">Limited Time Offer</span></div>

              <h3 className="text-3xl font-bold mb-4">LEAP Program</h3>
              <p className="text-gray-600 mb-6">
                Launch, Evaluate, Accelerate, and Progress with our comprehensive onboarding program. Get hands-on experience with our enterprise solutions with a guided implementation process.
              </p>
              <div className="bg-teal-800 text-white p-6 rounded-lg space-y-4 max-w-sm">
                <ul className="space-y-3">
                  {[
                    "30-day guided implementation",
                    "Dedicated technical support",
                    "Custom integration planning"
                  ].map((text, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-teal-300 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>

                <button className="bg-white text-teal-800 px-5 py-2 rounded-lg font-medium flex items-center space-x-2 hover:bg-teal-100 transition">
                  <span>Start Free Trial</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>


            </div>
          </div>
        </div>
      </section>
      <section className="py-16 px-6 bg-gray-50">
        <div className="container mx-auto text-center">

          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center mb-12">
              <div className="inline-flex items-center bg-teal-100 text-teal-800 rounded-full px-4 py-1 mb-6"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-award h-4 w-4 mr-2"><circle cx="12" cy="8" r="6">
              </circle><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path></svg><span className="text-sm font-semibold">Certified Excellence</span>
              </div>
              <h2 className="text-4xl font-bold mb-6">Certified Cribl Expertise</h2>
              <p className="text-xl text-gray-600">Our Cribl certified team ensures world-class implementation and support for your data infrastructure</p>
            </div><div className="grid md:grid-cols-4 gap-8"><div className="bg-gray-50 rounded-xl p-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 rounded-full mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-user-check h-8 w-8 text-teal-600">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle><polyline points="16 11 18 13 22 9"></polyline></svg>
              </div><h3 className="text-2xl font-bold mb-2">70+</h3><p className="text-gray-600">Cribl Certified Users</p></div>
              <div className="bg-gray-50 rounded-xl p-8 text-center"><div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 rounded-full mb-6"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-settings h-8 w-8 text-teal-600">
                <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z">
                </path><circle cx="12" cy="12" r="3"></circle></svg></div><h3 className="text-2xl font-bold mb-2">50+</h3><p className="text-gray-600">Cribl Certified Admins</p></div><div className="bg-gray-50 rounded-xl p-8 text-center"><div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 rounded-full mb-6"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-award h-8 w-8 text-teal-600">
                  <circle cx="12" cy="8" r="6"></circle><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path></svg></div><h3 className="text-2xl font-bold mb-2">120+</h3><p className="text-gray-600">Total Certifications</p></div><div className="bg-gray-50 rounded-xl p-8 text-center"><div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 rounded-full mb-6"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-clock h-8 w-8 text-teal-600"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg></div><h3 className="text-2xl font-bold mb-2">24/7</h3><p className="text-gray-600">Expert Support</p></div>
            </div><div className="mt-12 text-center">
              <button className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-lg font-semibold inline-flex items-center">Work with Our Experts<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-arrow-right ml-2 h-5 w-5">
                <path d="M5 12h14">
                </path><path d="m12 5 7 7-7 7"></path>
              </svg>
              </button>
            </div>
          </div>


        </div>
      </section>

      {/* Our Services Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Seek More from Your Data with our comprehensive solutions that streamline collection, processing, and analysis across your entire infrastructure
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                  <Database className="w-6 h-6 text-teal-600" />
                </div>
                <CardTitle>Data Stream Processing</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Route, filter, and transform data in motion with advanced stream processing capabilities powered by Cribl Stream.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-blue-600" />
                </div>
                <CardTitle>Storage Solutions</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  End-to-end implementation and optimization of your Snowflake data cloud, from architecture to automation
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
                <CardTitle>Observability Pipeline</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Reduce costs and improve data quality with intelligent observability pipelines that process and route machine data at scale.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-purple-600" />
                </div>
                <CardTitle>Edge Data Collection</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Collect and process data at the edge with Cribl Edge, reducing latency and bandwidth costs while ensuring data quality.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                  <Globe className="w-6 h-6 text-orange-600" />
                </div>
                <CardTitle>Security & Compliance</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Implement robust security controls and maintain compliance with industry regulations while managing sensitive data.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                  <CheckCircle className="w-6 h-6 text-red-600" />
                </div>
                <CardTitle>Managed Services</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  24/7 monitoring, maintenance, and optimization of your data infrastructure to ensure peak performance and reliability.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      <section className="py-16 px-6 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80"
                alt="Why choose Softwairs team meeting"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
            <div>
              <h3 className="text-3xl font-bold mb-6">Why Choose Seekvens.ai</h3>

              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-lg mb-2">Technical Excellence</h4>
                  <p className="text-gray-600">
                    Expert team with deep expertise in data infrastructure, stream processing, and cloud technologies.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-lg mb-2">End-to-End Solutions</h4>
                  <p className="text-gray-600">
                    Comprehensive services from initial assessment to ongoing optimization and support.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-lg mb-2">Proven Methodology</h4>
                  <p className="text-gray-600">
                    Systematic approach ensuring successful implementation and continuous improvement of your data infrastructure.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 px-6">
        <div className="container mx-auto text-center">
          <section id="about" className="py-20 bg-gray-50"><div className="container mx-auto px-6"><h2 className="text-4xl font-bold text-center mb-16">Global Presence</h2><div className="grid md:grid-cols-3 gap-8"><div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"><div className="p-8"><div className="flex items-center justify-center mb-6"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-globe h-16 w-16 text-teal-600">
            <circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg></div><h3 className="text-xl font-bold mb-4">Prosper, Texas</h3><p className="text-gray-600 mb-4">Global Headquarters</p><ul className="space-y-3"><li className="flex items-start"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-check h-5 w-5 text-teal-600 mr-2 mt-1 flex-shrink-0"><path d="M20 6 9 17l-5-5"></path></svg><span>Strategic proximity to major tech hubs and enterprise clients in North America</span></li><li className="flex items-start"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-check h-5 w-5 text-teal-600 mr-2 mt-1 flex-shrink-0"><path d="M20 6 9 17l-5-5"></path></svg><span>Central location for coordinating global operations and client services</span></li>
              <li className="flex items-start"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-check h-5 w-5 text-teal-600 mr-2 mt-1 flex-shrink-0"><path d="M20 6 9 17l-5-5"></path></svg><span>Access to rich talent pool from Texas's growing tech ecosystem</span></li></ul></div></div><div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"><div className="p-8"><div className="flex items-center justify-center mb-6"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-users-round h-16 w-16 text-teal-600"><path d="M18 21a8 8 0 0 0-16 0"></path><circle cx="10" cy="8" r="5"></circle><path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"></path></svg></div><h3 className="text-xl font-bold mb-4">Bangalore</h3><p className="text-gray-600 mb-4">Technical Excellence</p><ul className="space-y-3"><li className="flex items-start"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-check h-5 w-5 text-teal-600 mr-2 mt-1 flex-shrink-0">
                <path d="M20 6 9 17l-5-5"></path></svg>
                <span>Premier talent hub for AI and machine learning expertise</span></li>
                <li className="flex items-start"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-check h-5 w-5 text-teal-600 mr-2 mt-1 flex-shrink-0">
                  <path d="M20 6 9 17l-5-5"></path></svg><span>Home to our advanced R&amp;D center for data processing innovations</span></li>
                <li className="flex items-start"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-check h-5 w-5 text-teal-600 mr-2 mt-1 flex-shrink-0"><path d="M20 6 9 17l-5-5"></path></svg><span>Strategic partnerships with leading tech institutions</span></li></ul></div></div><div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <div className="p-8">
                <div className="flex items-center justify-center mb-6"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-clock3 h-16 w-16 text-teal-600"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16.5 12"></polyline></svg></div><h3 className="text-xl font-bold mb-4">Hyderabad</h3><p className="text-gray-600 mb-4">Operational Excellence</p><ul className="space-y-3"><li className="flex items-start"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-check h-5 w-5 text-teal-600 mr-2 mt-1 flex-shrink-0"><path d="M20 6 9 17l-5-5"></path></svg><span>24/7 operational coverage ensuring continuous support for global clients</span></li><li className="flex items-start"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-check h-5 w-5 text-teal-600 mr-2 mt-1 flex-shrink-0"><path d="M20 6 9 17l-5-5"></path></svg>
                  <span>Rich ecosystem of tech talent specializing in data engineering</span></li><li className="flex items-start"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-check h-5 w-5 text-teal-600 mr-2 mt-1 flex-shrink-0"><path d="M20 6 9 17l-5-5"></path></svg><span>Specialized team for complex data integration solutions</span></li></ul></div></div></div></div></section>


        </div>
      </section>
      <section className="py-20 px-6 bg-gray-900 text-white mb-10">
        <div className="container mx-auto text-center max-w-4xl">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Optimize Your Data Infrastructure?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Partner with Seekvens.ai for expert implementation and managed services that maximize the value of your data investments.
          </p>
          <a href="mailto:sales@seekvens.ai" className="text-xl text-teal-400 hover:text-teal-300 mb-8 block">sales@seekvens.ai</a>
          <button className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-3 rounded-lg font-semibold inline-flex items-center">Contact Us<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-arrow-right ml-2 h-5 w-5"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg></button>
        </div>
      </section>





      <div className="bg-gray-800 py-8 px-4 text-gray-300 relative">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-6">
            <div className="bg-white rounded-full p-2 shadow-md">
              <img src="/MicrosoftTeams-image-8-150x150.png" alt="EdVensWa Seal" className="h-16 w-16 object-contain" />
            </div>
            <div className="text-sm border-l border-gray-600 pl-6 h-full flex flex-col justify-center">
              <p>11205 Alpharetta Hwy,<br />STE H2, Roswell, GA<br />30076</p>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-start text-sm">
            <p>
              <span className="font-medium">Telephone: </span>
              <a href="tel:1-877-253-3484" className="hover:text-white transition-colors duration-200">1-877-253-3484</a>
            </p>
            <p className="mt-1">
              <span className="font-medium">Email: </span>
              <a href="mailto:info@edvenswa.com" className="hover:text-white transition-colors duration-200">info@edvenswa.com</a>
            </p>
          </div>

          <div className="flex items-center gap-6">
            <a href="https://www.linkedin.com/company/edvenswa-tech-llc/" className="flex flex-col items-center text-gray-400 hover:text-white transition-colors duration-200 group" aria-label="LinkedIn">
              <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 8C17.6569 8 19 9.34315 19 11V20H16V11C16 10.4477 15.5523 10 15 10C14.4477 10 14 10.4477 14 11V20H11V11C11 9.34315 12.3431 8 14 8C14.6569 8 15.2813 8.21989 15.7778 8.61803L16 8ZM6 20H9V11H6V20ZM7.5 5C6.67157 5 6 5.67157 6 6.5C6 7.32843 6.67157 8 7.5 8C8.32843 8 9 7.32843 9 6.5C9 5.67157 8.32843 5 7.5 5Z" />
              </svg>
              <span className="text-xs mt-1 group-hover:text-white transition-colors duration-200">LinkedIn</span>
            </a>
            <a href="https://twitter.com/edvenswa" className="flex flex-col items-center text-gray-400 hover:text-white transition-colors duration-200 group" aria-label="Twitter">
              <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18.244 2.25H21.5L14.288 10.513L22 21.75H14.712L9.244 14.5L3.756 21.75H0.5L8.009 13.24L1.314 2.25H8.381L13.155 8.293L18.244 2.25ZM15.372 20.25H17.433L7.009 3.75H4.792L15.372 20.25Z" />
              </svg>
              <span className="text-xs mt-1 group-hover:text-white transition-colors duration-200">Twitter</span>
            </a>
            <a href="https://m.facebook.com/edvenswa/" className="flex flex-col items-center text-gray-400 hover:text-white transition-colors duration-200 group" aria-label="Facebook">
              <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2ZM14.075 10.45H12.21V9.135C12.21 8.685 12.445 8.445 12.875 8.445H14.135V6.155C13.915 6.135 13.065 6.075 12.195 6.075C10.415 6.075 9.175 7.155 9.175 9.075V10.45H8V13.265H9.175V20H12.21V13.265H14.075L14.355 10.45Z" />
              </svg>
              <span className="text-xs mt-1 group-hover:text-white transition-colors duration-200">Facebook</span>
            </a>
          </div>
        </div>

        <div className="container mx-auto mt-8 pt-4 border-t border-gray-700 text-center text-gray-500 text-sm flex flex-col md:flex-row justify-center items-center gap-4">
          <p>&copy; 2007-2025 Seekvens All rights reserved</p>
          <div className="flex items-center space-x-4">
            <a href="/terms" className="hover:text-white transition-colors duration-200">Terms & Conditions</a>
            <a href="/privacypolicy" className="hover:text-white transition-colors duration-200">Privacy Policy</a>
          </div>
        </div>

        {/* Back to top button */}
        {/* <button 
        className="fixed bottom-6 right-6 bg-teal-500 text-white p-3 rounded-full shadow-lg hover:bg-teal-600"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <ArrowUp className="h-5 w-5" />
      </button> */}
      </div>



      {/* Back to top button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 bg-teal-500 text-white p-3 rounded-full shadow-lg hover:bg-teal-600"
        aria-label="Back to top"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </div>
  );
}
