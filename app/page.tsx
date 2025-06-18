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
            Unlock the Power of Your <br/>Enterprise Data
          </h1>
          <p className="text-xl mb-5">Seek More from Your Data with our expert integration services</p>
          <p className="text-xl mb-8 opacity-90">
           Transform your data infrastructure with Snowflake and Cribl. Streamline, analyze, and optimize your data pipeline for maximum business value. </p>
          <Link  className="bg-teal-500 hover:bg-teal-400 text-white px-8 py-3" href="/contact-us" >
            Get Started
          </Link>
        </div>
      </section>
      <section className=" py-16 px-6">
        <div className="container mx-auto max-w-6xl">

        
       <h2 className="text-3xl font-bold mb-4" >From Complexity to Cohesion: Unifying Data,
        <br/> Security, and AI through Observability</h2> 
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
                src="https://images.unsplash.com/photo-1605810230434-7631ac76ec81?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80" 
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
                src="https://images.unsplash.com/photo-1518877593221-1f28583780b4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80" 
                alt="AI technology visualization" 
                className="rounded-lg shadow-lg w-full"
              />
            </div>
            <div>
              <div className="bg-blue-100 text-blue-800 mb-4">AI Insights</div>
              <h3 className="text-3xl font-bold mb-4">Join us at C3AI AI Trap</h3>
              <p className="text-gray-600 mb-6">
                Discover the latest in AI technology and enterprise solutions at our exclusive C3AI AI Trap event. 
                Network with industry experts and learn about cutting-edge artificial intelligence applications.
              </p>
              <Button className="bg-blue-600 hover:bg-blue-700">
                Register Now
              </Button>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 px-6 bg-teal-700 text-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="bg-teal-500 text-white mb-4">Executive Summit</div>
              <h3 className="text-3xl font-bold mb-4">CxO Conference 2024</h3>
              <p className="opacity-90 mb-6">
                Join C-level executives and industry leaders at our annual CxO Conference. 
                Explore strategic insights, digital transformation trends, and the future of enterprise technology.
              </p>
              <Button className="bg-white text-teal-700 hover:bg-gray-100">
                Learn More
              </Button>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80" 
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
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80" 
                alt="LEAP Program team collaboration" 
                className="rounded-lg shadow-lg w-full"
              />
            </div>
            <div>
              <div className="bg-green-100 text-green-800 mb-4">LEAP Program</div>
              <h3 className="text-3xl font-bold mb-4">LEAP Program</h3>
              <p className="text-gray-600 mb-6">
                Accelerate your digital transformation journey with our comprehensive LEAP Program. 
                Designed for enterprises ready to embrace AI and advanced analytics solutions.
              </p>
              <Button className="bg-green-600 hover:bg-green-700">
                Apply Now
              </Button>
            </div>
          </div>
        </div>
      </section>
 <section className="py-16 px-6 bg-gray-50">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Certified Gold Enterprise</h2>
          <p className="text-gray-600 mb-12 max-w-3xl mx-auto">
            Recognized as a Certified Gold Enterprise partner, we deliver world-class solutions 
            with proven expertise in enterprise data management and AI implementation.
          </p>
          
          <div className="grid md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-teal-600" />
              </div>
              <h4 className="font-semibold text-2xl">500+</h4>
              <p className="text-gray-600">Clients Served</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Database className="w-8 h-8 text-blue-600" />
              </div>
              <h4 className="font-semibold text-2xl">1M+</h4>
              <p className="text-gray-600">Data Points Processed</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="font-semibold text-2xl">99%</h4>
              <p className="text-gray-600">Uptime Guarantee</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-purple-600" />
              </div>
              <h4 className="font-semibold text-2xl">24/7</h4>
              <p className="text-gray-600">Support Available</p>
            </div>
          </div>
          
          <Button className="bg-teal-600 hover:bg-teal-700 mt-8">
            View Certification
          </Button>
        </div>
      </section>

      {/* Our Services Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Comprehensive data and AI solutions tailored to your enterprise needs
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                  <Database className="w-6 h-6 text-teal-600" />
                </div>
                <CardTitle>Data Pipeline Creation</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Build robust, scalable data pipelines that seamlessly integrate with your existing infrastructure 
                  and ensure reliable data flow across your organization.
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-blue-600" />
                </div>
                <CardTitle>Design Validation</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Validate your data architecture and AI models with comprehensive testing frameworks 
                  to ensure optimal performance and reliability.
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
                <CardTitle>Predictive Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Leverage advanced machine learning algorithms to predict trends, identify opportunities, 
                  and make data-driven decisions for your business.
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-purple-600" />
                </div>
                <CardTitle>Data Integration</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Seamlessly integrate data from multiple sources and formats to create a unified, 
                  comprehensive view of your business operations.
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                  <Globe className="w-6 h-6 text-orange-600" />
                </div>
                <CardTitle>Scada & Controls</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Implement advanced SCADA systems and industrial controls for real-time monitoring 
                  and automated decision-making in industrial environments.
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                  <CheckCircle className="w-6 h-6 text-red-600" />
                </div>
                <CardTitle>Project Services</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  End-to-end project management for complex data initiatives, ensuring timely delivery 
                  and successful implementation of your data strategy.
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
              <h3 className="text-3xl font-bold mb-6">Why Choose Softwairs.ai</h3>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-lg mb-2">Technical Excellence</h4>
                  <p className="text-gray-600">
                    Our team of certified experts brings deep technical knowledge and proven experience 
                    in enterprise data solutions and AI implementation.
                  </p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-lg mb-2">End-to-End Solutions</h4>
                  <p className="text-gray-600">
                    From initial consultation to deployment and ongoing support, we provide comprehensive 
                    services that cover every aspect of your data journey.
                  </p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-lg mb-2">Proven Methodology</h4>
                  <p className="text-gray-600">
                    Our battle-tested methodologies ensure successful project delivery while minimizing 
                    risks and maximizing return on investment.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 px-6">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">Global Presence</h2>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-blue-600" />
              </div>
              <h4 className="font-semibold text-xl mb-2">Middle East</h4>
              <p className="text-gray-600">
                Riyadh, Saudi Arabia<br />
                Dubai, UAE<br />
                Doha, Qatar
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="font-semibold text-xl mb-2">North America</h4>
              <p className="text-gray-600">
                New York, USA<br />
                Toronto, Canada<br />
                San Francisco, USA
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-purple-600" />
              </div>
              <h4 className="font-semibold text-xl mb-2">Asia-Pacific</h4>
              <p className="text-gray-600">
                Singapore<br />
                Mumbai, India<br />
                Sydney, Australia
              </p>
            </div>
          </div>
        </div>
      </section>
       <section className="py-20 px-6 bg-gray-900 text-white mb-10">
        <div className="container mx-auto text-center max-w-4xl">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Optimize Your Data Infrastructure?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Transform your business with our comprehensive data and AI solutions. 
            Let's discuss how we can help you unlock the full potential of your data assets.
          </p>
          <Button size="lg" className="bg-teal-600 hover:bg-teal-500 text-white px-8 py-3">
            Schedule Consultation
          </Button>
        </div>
      </section>

      <ContactForm/>


      {/* Stats */}
      <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 mb-16 px-4">
        <div className="text-center">
          <h3 className="text-3xl font-bold">16</h3>
          <p className="text-sm">Years<br />Proven Track Record</p>
        </div>
        <div className="h-12 w-px bg-gray-300 hidden md:block"></div>
        <div className="text-center">
          <h3 className="text-3xl font-bold">98%</h3>
          <p className="text-sm">Customer Retention</p>
        </div>
        <div className="h-12 w-px bg-gray-300 hidden md:block"></div>
        <div className="text-center">
          <h3 className="text-3xl font-bold">500+</h3>
          <p className="text-sm">Projects<br />We Have Completed</p>
        </div>
        <div className="h-12 w-px bg-gray-300 hidden md:block"></div>
        <div className="flex items-center">
          <Image src="/BSE-300x102.png" alt="BSE Logo" width={80} height={40} />
        </div>
        <div className="ml-4">
            <Link
              href="/contact-us"
              className="inline-block bg-teal-500 text-white px-4 py-2 rounded text-sm md:text-base"
            >
              Get in touch
            </Link>
        </div>
      </div>

      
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
                  <path d="M16 8C17.6569 8 19 9.34315 19 11V20H16V11C16 10.4477 15.5523 10 15 10C14.4477 10 14 10.4477 14 11V20H11V11C11 9.34315 12.3431 8 14 8C14.6569 8 15.2813 8.21989 15.7778 8.61803L16 8ZM6 20H9V11H6V20ZM7.5 5C6.67157 5 6 5.67157 6 6.5C6 7.32843 6.67157 8 7.5 8C8.32843 8 9 7.32843 9 6.5C9 5.67157 8.32843 5 7.5 5Z"/>
                </svg>
              <span className="text-xs mt-1 group-hover:text-white transition-colors duration-200">LinkedIn</span>
            </a>
            <a href="https://twitter.com/edvenswa" className="flex flex-col items-center text-gray-400 hover:text-white transition-colors duration-200 group" aria-label="Twitter">
              <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.244 2.25H21.5L14.288 10.513L22 21.75H14.712L9.244 14.5L3.756 21.75H0.5L8.009 13.24L1.314 2.25H8.381L13.155 8.293L18.244 2.25ZM15.372 20.25H17.433L7.009 3.75H4.792L15.372 20.25Z"/>
                </svg>
              <span className="text-xs mt-1 group-hover:text-white transition-colors duration-200">Twitter</span>
            </a>
            <a href="https://m.facebook.com/edvenswa/" className="flex flex-col items-center text-gray-400 hover:text-white transition-colors duration-200 group" aria-label="Facebook">
              <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2ZM14.075 10.45H12.21V9.135C12.21 8.685 12.445 8.445 12.875 8.445H14.135V6.155C13.915 6.135 13.065 6.075 12.195 6.075C10.415 6.075 9.175 7.155 9.175 9.075V10.45H8V13.265H9.175V20H12.21V13.265H14.075L14.355 10.45Z"/>
                </svg>
              <span className="text-xs mt-1 group-hover:text-white transition-colors duration-200">Facebook</span>
            </a>
          </div>
        </div>

        <div className="container mx-auto mt-8 pt-4 border-t border-gray-700 text-center text-gray-500 text-sm flex flex-col md:flex-row justify-center items-center gap-4">
          <p>&copy; 2007-2025 Edvenswa All rights reserved</p>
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

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-4 border-t border-gray-700">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm">
            <div>
              <p>© 2007-2025 Edvenswa All rights reserved</p>
            </div>
            <div className="flex gap-4 mt-2 md:mt-0">
              <Link href="/terms" className="text-gray-300 hover:text-white">Terms & Conditions</Link>
              <Link href="/privacypolicy" className="text-gray-300 hover:text-white">Privacy Policy</Link>
            </div>
          </div>
        </div>
      </footer>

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
