"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, ArrowRight, ArrowLeft, MapPin, Clock, DollarSign, Calendar, CalendarClock } from "lucide-react";
import { useRouter } from "next/navigation"; // Import useRouter
import NavigationMenu from '@/components/NavigationMenu';
import Footer from '@/components/Footer';
import PageMetadata from '@/components/PageMetaData';

interface JobPosting {
  id: string;
  job_title: string;
  job_description: string;
  job_location: string;
  job_type: string;
  salary_range: string;
  department: string;
  posted_date: string;
  experience_level: string;
  post_startdate: string;
  post_enddate: string;
}

const Jobs = () => {
  const [jobPostings, setJobPostings] = useState<JobPosting[]>([]);
  const router = useRouter(); // Initialize router

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch("/api/JobPostings");
        const data = await response.json();

        // Ensure the response is an array
        if (Array.isArray(data)) {
          setJobPostings(data);
          console.log("Fetched job postings:", JSON.stringify(data));
        } else {
          console.error("Invalid data format: Expected an array");
          setJobPostings([]); // Fallback to an empty array
        }
      } catch (error) {
        console.error("Error fetching jobs:", error);
        setJobPostings([]); // Fallback to an empty array in case of error
      }
    };

    fetchJobs();
  }, []);

  const handleBackToHome = () => {
    // For demo purposes, just log the navigation
    console.log("Navigate to home");
    router.push("/");
  };

  const handleJobClick = (jobId: string) => {
    router.push(`/JobPostings/${jobId}`); // Navigate to the detailed job page
  };

  return (
    <>  <NavigationMenu />
    <PageMetadata 
        title="JobPostings - Edvenswa Enterprises Website"
        description="Edvenswa Enterprises"
        keywords="Edvenswa Enterprises Software solutions, artificial intelligence, machine learning, business transformation, Edvenswa, AI consulting, enterprise AI"
        ogUrl="/"
        canonicalUrl="/"
      />
    
    <div className="min-h-screen bg-gray-50">
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            {/* <button
              onClick={handleBackToHome}
              className="flex items-center text-[#019c9d] hover:text-[#019c9d]/80 p-3 mb-8 transition-colors"
            >
              <ArrowLeft size={18} className="mr-2" />
              Back to Home
            </button> */}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1 bg-[#019c9d]/10 text-[#019c9d] rounded-full text-sm font-medium mb-4"
            >
              Career Opportunities
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold mb-6 text-gray-900"
            >
              Join Our Team
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto text-gray-600 text-lg"
            >
              Discover exciting career opportunities and become part of our innovative team. 
              We&apos;re looking for passionate individuals to help shape the future.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {jobPostings.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200"
              >
                 <div
          onClick={() => handleJobClick(job.id)} // Redirect when clicking anywhere on the post
        className="cursor-pointer"
      >

                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="bg-[#019c9d] text-white text-xs font-medium px-3 py-1 rounded-full">
                      {job.department}
                    </span>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      {job.experience_level}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold mb-3 text-gray-900 line-clamp-2">
                    {job.job_title}
                  </h3>

                  <p className="text-gray-600 mb-4 text-sm line-clamp-3">
                    {job.job_description.split(" ").slice(0, 20).join(" ")}...
                  </p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-500">
                      <MapPin size={14} className="mr-2" />
                      <span>{job.job_location}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <Clock size={14} className="mr-2" />
                      <span>{job.job_type}</span>
                    </div>
                    {/* <div className="flex items-center text-sm text-gray-500">
                      <DollarSign size={14} className="mr-2" />
                      <span>{job.salary_range}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <Briefcase size={14} className="mr-2" />
                      <span>Posted {new Date(job.posted_date).toLocaleDateString()}</span>
                    </div> */}
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar size={14} className="mr-2" />
                      <span>Job Opening: {new Date(job.post_startdate).toLocaleDateString()}</span>
                    </div><div className="flex items-center text-sm text-gray-500">
                      <CalendarClock size={14} className="mr-2" />
                      <span>Job Closing: {new Date(job.post_enddate).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <button
                      className="text-[#019c9d] hover:text-[#019c9d]/80 text-sm font-medium transition-colors flex items-center"
                      onClick={() => handleJobClick(job.id)} // Updated to navigate
                    >
                      View Details <ArrowRight size={16} className="ml-1" />
                    </button>
                    {/* <button className="bg-[#019c9d] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#019c9d]/90 transition-colors">
                      Apply Now
                    </button> */}
                  </div>
                </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Empty State */}
          {jobPostings.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <Briefcase size={64} className="mx-auto text-gray-300 mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No Job Postings Available</h3>
              <p className="text-gray-500">Check back soon for new opportunities!</p>
            </motion.div>
          )}

          {/* Pagination placeholder - similar to your blog component */}
          {jobPostings.length > 0 && (
            <div className="mt-12 flex justify-center">
              {/* Pagination component would go here */}
            </div>
          )}
        </div>
      </section>
     <Footer/>
    </div>
     </>
  );
};

export default Jobs;