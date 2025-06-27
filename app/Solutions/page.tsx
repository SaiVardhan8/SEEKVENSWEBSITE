



"use client"
import React from 'react';
import NavigationMenu from '@/components/NavigationMenu';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import PageMetadata from '@/components/PageMetaData';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Brain, ShieldCheck, Factory, ShoppingCart, Server } from "lucide-react";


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
                            <Link href="/Solutions/Seekvens-LogHub">
                                <Card>
                                    <CardHeader>
                                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                                            <Server className="w-6 h-6 text-blue-600" />
                                        </div>
                                        <CardTitle>LogHub</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <CardDescription>
                                            Unified observability pipeline for log ingestion, enrichment, and routing.
                                        </CardDescription>
                                    </CardContent>
                                </Card>
                            </Link>
                            <Link href="/Solutions/Seekvens-StoreSight">
                                <Card>
                                    <CardHeader>
                                        <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                                            <ShoppingCart className="w-6 h-6 text-indigo-600" />
                                        </div>
                                        <CardTitle>StoreSight</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <CardDescription>
                                            Retail and CPG observability across POS, inventory, and digital channels.
                                        </CardDescription>
                                    </CardContent>
                                </Card>
                            </Link>
                            <Link href="/Solutions/Seekvens-FactoryPulse">
                                <Card>
                                    <CardHeader>
                                        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                                            <Factory className="w-6 h-6 text-green-600" />
                                        </div>
                                        <CardTitle>FactoryPulse</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <CardDescription>
                                            Real-time OT/IT integration and anomaly detection for smart manufacturing.
                                        </CardDescription>
                                    </CardContent>
                                </Card>
                            </Link>
                            <Link href="/Solutions/Seekvens-AuditStream">
                                <Card>
                                    <CardHeader>
                                        <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
                                            <ShieldCheck className="w-6 h-6 text-yellow-600" />
                                        </div>
                                        <CardTitle>AuditStream</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <CardDescription>
                                            Log replay, retention, and compliance engine for security and governance.
                                        </CardDescription>
                                    </CardContent>
                                </Card>
                            </Link>
                            <Link href="/Solutions/Seekvens-InsightAI">
                                <Card>
                                    <CardHeader>
                                        <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-4">
                                            <Brain className="w-6 h-6 text-pink-600" />
                                        </div>
                                        <CardTitle>InsightAI</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <CardDescription>
                                            AI-augmented observability with natural language pipelines and root cause intelligence.
                                        </CardDescription>
                                    </CardContent>
                                </Card>
                            </Link>
                            <Link href="/Solutions/Seekvens-FHIRBridge">
                                <Card>
                                    <CardHeader>
                                        <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                                            <Activity className="w-6 h-6 text-red-600" />
                                        </div>
                                        <CardTitle>FHIRBridge</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <CardDescription>
                                            Real-time HL7, EDI, CDA, and FHIR conversion for healthcare interoperability.
                                        </CardDescription>
                                    </CardContent>
                                </Card>
                            </Link>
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

