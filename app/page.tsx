"use client"
import { Button } from "@/components/ui/button";
import React from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import Footer from '@/components/Footer';
import { FaLinkedin, FaTwitter, FaFacebook } from 'react-icons/fa';
import { useState, useEffect } from 'react';
import NavigationMenu from '@/components/NavigationMenu';
import ContactForm from '@/components/ContactForm';
import PageMetadata from '@/components/PageMetaData';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Users, Globe, TrendingUp, Database, Shield, Zap, Settings, Map, Calendar, Clock, Locate, User, Badge, BadgeCheck, ArrowRight, ChevronRight, MapPin } from "lucide-react";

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

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-teal-600 mr-2 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <PageMetadata
        title="Home - Seekvens AI"
        description="Seekvens AI"
        keywords=""
        ogUrl="/"
        canonicalUrl="/"
      />

      <NavigationMenu />
      <section className="relative bg-teal-800 text-white py-20 overflow-hidden">
        {/* Banner Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')`
          }}
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-teal-900/70" />

        {/* Content */}
        <div className="container mx-auto relative z-10 px-4">
          <h1 className="text-5xl font-bold mb-6">
            Unlock the Power of Your <br />Enterprise Data
          </h1>
          <p className="text-xl mb-5">Seek More from Your Data with our expert integration services</p>
          <p className="text-xl mb-8 opacity-90">
            Transform your data infrastructure with Snowflake and Cribl. Streamline, analyze, and optimize your data pipeline for maximum business value.
          </p>
          <a
            className="bg-teal-500 hover:bg-teal-400 text-white px-8 py-3 font-semibold inline-flex items-center transition-colors duration-200 rounded-md"
            href="mailto:sales@seekvens.ai?subject=Get%20Started%20with%20Seekvens.ai"
          >
            Get Started
            <ArrowRight className="ml-2" />
          </a>
        </div>
      </section>


      {/* <section className="py-16 px-6">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
 
              <span className="bg-teal-100 text-teal-800 hover:bg-teal-100 mb-4 rounded-xl px-8 ">RSA Conference 2025</span>
            
              <h3 className="text-3xl font-bold mb-4">RSA Conference 2025 – Thank You for Joining Us</h3>
              <p className="text-gray-600 mb-6">
                We had an incredible time connecting with industry leaders, clients, and partners at the RSA Conference 2025 in San Francisco (April 28 – May 1). Our team at Seekvens.ai showcased the work we did, and we're grateful for the overwhelming interest and engagement.

                <p>Stay tuned as we continue to push the boundaries of intelligent data infrastructure with our valued technology partners.
                </p>
              </p>
             
            </div>
            <div className="relative">
              <img
                src="/rsa_2025.avif"
                alt="Conference attendees at RSA Conference 2025"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </section> */}


      <section className="py-16 px-6 bg-gray-50">
        <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
  <div className="relative">
    <img
      src="/joinus_pitstop.avif"
      alt="AI technology visualization"
      className="rounded-lg shadow-lg w-full"
    />
  </div>
  <div>
    <div className="inline-flex items-center bg-blue-100 text-blue-800 rounded-full px-4 py-1 mb-6">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-award h-4 w-4 mr-2">
        <circle cx="12" cy="8" r="6"></circle>
        <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path>
      </svg>
      <span className="text-sm font-semibold">AI Insights</span>
    </div>
    <h3 className="text-3xl font-bold mb-4">Join us at Cribl Pit Stop</h3>
    <p className="text-gray-600 mb-6">
      Experience hands-on demonstrations, network with industry experts, and discover the latest innovations in data observability and stream processing.
    </p>

    <div className="flex border rounded-lg divide-x w-fit mb-4">
  {/* First Box */}
  <div className="p-4 pr-6">
    <div className="flex space-x-3 mb-2">
      <MapPin />
      <p className="text-gray-700 font-medium">Atlanta, GA</p>
    </div>
    <div className="flex space-x-3">
      <Calendar />
      <p className="text-gray-700 font-medium">July 15th, 2025</p>
    </div>
  </div>

  {/* Second Box */}
  <div className="p-4 pl-6">
    <div className="flex space-x-3 mb-2">
      <MapPin />
      <p className="text-gray-700 font-medium">Dallas</p>
    </div>
    <div className="flex space-x-3">
      <Calendar />
      <p className="text-gray-700 font-medium">July 17th, 2025</p>
    </div>
  </div>
</div>


    <Link href="mailto:sales@seekvens.ai?subject=Cribl%20Pit%20Stop%20Meeting%20Request" className="text-gray-600 hover:text-blue-500 transition-colors">
      <Button className="bg-blue-600 hover:bg-blue-700">
        Register Now
      </Button>
    </Link>
  </div>
        </div>
        </div>
      </section>
      <section className="py-2 px-6  mb-10 text-white">
        <div className="container bg-teal-800 px-10 py-10  mx-auto rounded-xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-white/20 text-white rounded-full px-4 py-1 mb-6"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-sparkles h-4 w-4 mr-2"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path><path d="M5 3v4"></path><path d="M19 17v4"></path><path d="M3 5h4"></path><path d="M17 19h4"></path></svg><span className="text-sm font-semibold">Major Event</span></div>

              <h3 className="text-3xl font-bold mb-4">Cribl Conference 2025</h3>
              <p className=" mb-6">
                Join us at Cribl Con 2025, the premier event for data observability and stream processing. Connect with industry experts, discover cutting-edge solutions, and shape the future of data infrastructure.
              </p>

              <div className="bg-teal-800 text-white p-6 rounded-lg space-y-4 max-w-sm">
                <div className="flex  space-x-2">
                  {/* <svg  className="w-5 h-5 text-teal-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13 21.314l-4.657-4.657a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg> */}
                  <MapPin></MapPin>
                  <span>National Harbor, MD</span>
                </div>

                <div className="flex items-center space-x-2 pb-5">
                  <Calendar></Calendar>
                  {/* <svg  className="w-5 h-5 text-teal-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3M16 7V3M4 11h16M5 20h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v11a2 2 0 002 2z" />
                  </svg> */}
                  <span>October 13–15, 2025</span>
                </div>
                <Link href="mailto:sales@seekvens.ai?subject=Cribl%20Con%202025%20Meeting%20Request"
                  className="text-gray-600 hover:text-blue-500 transition-colors ">
                  <button className="bg-white text-teal-800 px-5 py-2 rounded-lg font-medium flex items-center space-x-2 hover:bg-teal-100 transition">
                    <span>Schedule a Meeting</span>
                    <ChevronRight></ChevronRight>

                    {/* <svg  className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg> */}
                  </button></Link>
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
      <section className="py-2 px-2 mt-10 mb-10 text-white ">
        <div className="container mx-auto bg-teal-800 px-10 py-10  mx-auto rounded-xl ">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src="leap.avif"
                alt="LEAP Program team collaboration"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
            <div >
              <div className="inline-flex items-center bg-teal-700 text-teal-1000 rounded-full px-4 py-1 mb-6">

                <span className="text-sm font-semibold">Limited Time Offer</span></div>

              <h3 className="text-3xl font-bold text-white mb-4">LEAP Program</h3>
              <p className="text-gray-600 mb-6 text-white">
                Launch, Evaluate, Accelerate, and Progress with our comprehensive onboarding program. Get hands-on experience with our enterprise solutions with a guided implementation process.
              </p>
              <div className=" p-6 rounded-lg space-y-4 max-w-sm ">
                <ul className="space-y-3 pb-5">
                  {[
                    "30-day guided implementation",
                    "Dedicated technical support",
                    "Custom integration planning"
                  ].map((text, idx) => (
                    <li key={idx} className="flex items-start text-white space-x-2">
                      {/* <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 t mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg> */}
                      <BadgeCheck></BadgeCheck>
                      <span className="text-white">{text}</span>
                    </li>
                  ))}
                </ul>
                <Link href="mailto:sales@seekvens.ai?subject=Start%20LEAP%20Free%20Trial"
                  className="text-gray-600 hover:text-blue-500 transition-colors">
                  <button className="bg-white  px-5 py-2 rounded-lg font-medium flex items-center space-x-2 hover:bg-teal-100 transition">
                    <span className="text-teal-800">Start Free Trial</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button></Link>
              </div>


            </div>
          </div>
        </div>
      </section>
      <section className="py-16 px-6 bg-gray-50 bg-white">
        <div className="container mx-auto text-center">

          <div className="container  mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center mb-12">
              <div className="inline-flex items-center bg-teal-100 text-teal-800 rounded-full px-4 py-1 mb-6"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-award h-4 w-4 mr-2"><circle cx="12" cy="8" r="6">
              </circle><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path></svg><span className="text-sm font-semibold">Certified Excellence</span>
              </div>
              <h2 className="text-4xl font-bold mb-6">Certified Cribl Expertise</h2>
              <p className="text-xl text-gray-600">Our Cribl certified team ensures world-class implementation and support for your data infrastructure</p>
            </div><div className="grid md:grid-cols-4 gap-8"><div className="bg-gray-50 rounded-xl p-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 rounded-full mb-6">
                <User></User>
              </div><h3 className="text-2xl font-bold mb-2">70+</h3><p className="text-gray-600">Cribl Certified Users</p></div>
              <div className="bg-gray-50 rounded-xl p-8 text-center"><div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 rounded-full mb-6">
                <Settings></Settings>
              </div>
                <h3 className="text-2xl font-bold mb-2">80+</h3><p className="text-gray-600">Cribl Certified Admins</p></div><div className="bg-gray-50 rounded-xl p-8 text-center"><div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 rounded-full mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-award h-8 w-8 text-teal-600">
                    <circle cx="12" cy="8" r="6"></circle><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path></svg></div>
                <h3 className="text-2xl font-bold mb-2">150+</h3><p className="text-gray-600">Total Certifications</p></div><div className="bg-gray-50 rounded-xl p-8 text-center"><div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 rounded-full mb-6">

                  <Clock></Clock></div><h3 className="text-2xl font-bold mb-2">24/7</h3><p className="text-gray-600">Expert Support</p></div>
            </div><div className="mt-12 text-center">
              <Link href="mailto:sales@seekvens.ai?subject=Get%20Started%20with%20Seekvens.ai"
                className="text-gray-600 hover:text-blue-500 transition-colors">
                <button className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-lg font-semibold inline-flex items-center">Work with Our Experts
                  <ArrowRight className="ml-2"></ArrowRight>

                </button>
              </Link>
            </div>
          </div>


        </div>
      </section>

      <section className="py-16 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Seek More from Your Data with our comprehensive solutions that streamline collection, processing, and analysis across your entire infrastructure
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8  mx-auto">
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
        <div className="container mx-auto">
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
          <section id="about" className="py-20 bg-gray-50">
            <div className="container mx-auto px-6">
              <h2 className="text-4xl font-bold text-center mb-16">
                Global Presence
              </h2>

              {/* First row with 3 cards: Atlanta, Texas, Bangalore */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
                {/* Atlanta, Georgia */}
                <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  <div className="p-8">
                    <div className="flex items-center justify-center mb-6">
                      <svg className="lucide lucide-globe h-16 w-16 text-teal-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                        <path d="M2 12h20" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold mb-4">Atlanta, Georgia</h3>
                    <p className="text-gray-600 mb-4">Global Headquarters</p>
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <CheckIcon />
                        <span>
                          Nerve center for enterprise leadership,
                          cross-functional decision-making, and organizational
                          strategy
                        </span>
                      </li>
                      <li className="flex items-start">
                        <CheckIcon />
                        <span>
                          Well-connected to financial, logistics, and technology
                          corridors across the U.S. Southeast
                        </span>
                      </li>
                      <li className="flex items-start">
                        <CheckIcon />
                        <span>
                          Home to executive leadership, global planning teams,
                          and key client engagement functions
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Prosper, Texas */}
                <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  <div className="p-8">
                    <div className="flex items-center justify-center mb-6">
                      <svg
                        className="lucide lucide-landmark h-16 w-16 text-teal-600"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M3 22h18M6 18V10M10 18V10M14 18V10M18 18V10M2 10h20L12 2z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold mb-4">Prosper, Texas</h3>
                    {/* <p className="text-gray-600 mb-4">Global Headquarters</p> */}
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <CheckIcon />
                        <span>
                          Strategic proximity to major tech hubs and enterprise
                          clients in North America
                        </span>
                      </li>
                      <li className="flex items-start">
                        <CheckIcon />
                        <span>
                          Central location for coordinating global operations
                          and client services
                        </span>
                      </li>
                      <li className="flex items-start">
                        <CheckIcon />
                        <span>
                          Access to rich talent pool from Texas's growing tech
                          ecosystem
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Bangalore */}
                <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  <div className="p-8">
                    <div className="flex items-center justify-center mb-6">
                      <svg
                        className="lucide lucide-users-round h-16 w-16 text-teal-600"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M18 21a8 8 0 0 0-16 0" />
                        <circle cx="10" cy="8" r="5" />
                        <path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold mb-4">Bangalore</h3>
                    <p className="text-gray-600 mb-4">Technical Excellence</p>
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <CheckIcon />
                        <span>
                          Premier talent hub for AI and machine learning
                          expertise
                        </span>
                      </li>
                      <li className="flex items-start">
                        <CheckIcon />
                        <span>
                          Home to our advanced R&D center for data processing
                          innovations
                        </span>
                      </li>
                      <li className="flex items-start">
                        <CheckIcon />
                        <span>
                          Strategic partnerships with leading tech institutions
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Second row with 2 cards: Hyderabad and San Jose */}
              <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
                {/* Hyderabad */}
                <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  <div className="p-8">
                    <div className="flex items-center justify-center mb-6">
                      <svg
                        className="lucide lucide-clock3 h-16 w-16 text-teal-600"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16.5 12" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold mb-4">Hyderabad</h3>
                    <p className="text-gray-600 mb-4">Operational Excellence</p>
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <CheckIcon />
                        <span>
                          24/7 operational coverage ensuring continuous support
                          for global clients
                        </span>
                      </li>
                      <li className="flex items-start">
                        <CheckIcon />
                        <span>
                          Rich ecosystem of tech talent specializing in data
                          engineering
                        </span>
                      </li>
                      <li className="flex items-start">
                        <CheckIcon />
                        <span>
                          Specialized team for complex data integration
                          solutions
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* San Jose */}
                <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  <div className="p-8">
                    <div className="flex items-center justify-center mb-6">
                      <svg
                        className="lucide lucide-briefcase h-16 w-16 text-teal-600"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <rect width="20" height="14" x="2" y="7" rx="2" />
                        <path d="M16 3h-8a2 2 0 0 0-2 2v2h12V5a2 2 0 0 0-2-2Z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold mb-4">San Jose, CA</h3>
                    <p className="text-gray-600 mb-4">
                      Innovation & Collaboration
                    </p>
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <CheckIcon />
                        <span>
                          Positioned to support strategic collaboration across
                          product, engineering, and client success teams
                        </span>
                      </li>
                      <li className="flex items-start">
                        <CheckIcon />
                        <span>
                          Contributes to early-stage research and exploration of
                          emerging technologies
                        </span>
                      </li>
                      <li className="flex items-start">
                        <CheckIcon />
                        <span>
                          Aligned with long-term goals around innovation,
                          scalability, and technical growth
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>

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
      <Footer />
    </div>

  );
}
