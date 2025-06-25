



"use client"
import React from 'react';
import NavigationMenu from '@/components/NavigationMenu';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import PageMetadata from '@/components/PageMetaData';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Users, Globe, TrendingUp, Database, Shield, Zap, Book, Video } from "lucide-react";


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
                        src="/banners/insights_banner.jpg"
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
                                    Insights
                                </h2>
                            </div>
                            <p className="text-gray-600 max-w-2xl mx-auto">
                                Actionable Insights and AI Perspectives for the Modern Enterprise
                            </p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                            <Card>
                                <CardHeader>
                                    <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                                        <Globe className="w-6 h-6 text-indigo-600" />
                                    </div>
                                    <CardTitle>Thought Leadership</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <CardDescription>
                                        Insights and expertise to navigate the future of AI and data innovation — from strategic trends to disruptive technologies.
                                    </CardDescription>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                                        <CheckCircle className="w-6 h-6 text-green-600" />
                                    </div>
                                    <CardTitle>Client Impact Stories</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <CardDescription>
                                        Real stories, real results. See how organizations are transforming with Cribl’s data solutions and driving measurable impact.
                                    </CardDescription>
                                </CardContent>
                            </Card>

                            <Link href="/blog" passHref>
                                
                                    <Card>
                                        <CardHeader>
                                            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
                                                <Book className="w-6 h-6 text-yellow-600" />
                                            </div>
                                            <CardTitle>Blog</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <CardDescription>
                                                Your go-to source for the latest in AI and data engineering — news, tutorials, and thought-provoking commentary.
                                            </CardDescription>
                                        </CardContent>
                                    </Card>
                               
                            </Link>

                            <Card>
                                <CardHeader>
                                    <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                                        <Video className="w-6 h-6 text-red-600" />
                                    </div>
                                    <CardTitle>Events</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <CardDescription>
                                        On-demand sessions exploring AI innovation, observability best practices, and deep dives into real-world architectures.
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

