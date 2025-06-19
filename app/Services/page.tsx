



"use client"
import React from 'react';
import NavigationMenu from '@/components/NavigationMenu';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import PageMetadata from '@/components/PageMetaData';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Users, Globe, TrendingUp, Database, Shield, Zap } from "lucide-react";


export default function Business() {
    return (
        <section>
            <NavigationMenu />
            <PageMetadata
                title="Business - Edvenswa Enterprises Website"
                description="Edvenswa Enterprises"
                keywords="Edvenswa Enterprises Software solutions, artificial intelligence, machine learning, business transformation, Edvenswa, AI consulting, enterprise AI"
                ogUrl="/"
                canonicalUrl="/"
            />

            <div>

                <div className="text-center my-6 px-4">
                    <h2 className="inline-block uppercase tracking-wider text-gray-800 font-semibold bg-gray-200 px-4 py-2 text-lg md:text-xl">
                        Services
                    </h2>
                </div>
                <div className="w-full h-64 md:h-96 relative bg-gray-200">
                    <Image
                        src="/banners/services_b.png"
                        alt="Edvenswa Team in Office"
                        layout="fill"
                        objectFit="cover"
                        priority
                    />
                </div>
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

        </section>
    );
}

