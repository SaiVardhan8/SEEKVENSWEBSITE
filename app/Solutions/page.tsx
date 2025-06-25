



"use client"
import React from 'react';
import NavigationMenu from '@/components/NavigationMenu';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import PageMetadata from '@/components/PageMetaData';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Users, Globe, TrendingUp, Database, Shield, Zap, RefreshCcw, Code, Server } from "lucide-react";


export default function Business() {
    return (
        <section>
            <NavigationMenu />
            <PageMetadata
                title="Business - Seekvens AI"
                description="Seekvens AI"
                keywords=""
                ogUrl="/"
                canonicalUrl="/"
            />

            <div>


                <div className="w-full h-64 md:h-96 relative bg-gray-200">
                    <Image
                        src="/banners/solutions_banner.jpg"
                        alt="Edvenswa Team in Office"
                        layout="fill"
                        objectFit="cover"
                        priority
                    />
                </div>
                <section className="py-16 px-6">
                    <div className="container mx-auto">
                        <div className="text-center mb-12">
                            <div className="text-center my-2 px-4">
                                <h2 className="inline-block uppercase tracking-wider text-gray-800 font-semibold bg-gray-200 px-4 py-2 text-lg md:text-xl">
                                    Solutions
                                </h2>
                            </div>
                            <p className="text-gray-600 max-w-2xl mx-auto">
                                Empowering Enterprises with Scalable Data & AI Solutions
                            </p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                            <Card>
                                <CardHeader>
                                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                                        <RefreshCcw className="w-6 h-6 text-blue-600" />
                                    </div>
                                    <CardTitle>Alteryx to Dataiku Migration</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <CardDescription>
                                        Shift from Alteryx to Dataiku effortlessly using seekvens.ai’s accelerator designed to cut complexity and speed up deployment.
                                    </CardDescription>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                                        <Code className="w-6 h-6 text-purple-600" />
                                    </div>
                                    <CardTitle>SQL-to-Databricks Converter</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <CardDescription>
                                        Tackle legacy SQL with confidence. Our automated engine translates your code into Databricks-native workflows in minutes.
                                    </CardDescription>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                                        <Server className="w-6 h-6 text-green-600" />
                                    </div>
                                    <CardTitle>Multi-Source Data Ingestion</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <CardDescription>
                                        Connect, normalize, and onboard data from any platform using seekvens.ai’s plug-and-play ingestion framework built for scale.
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

