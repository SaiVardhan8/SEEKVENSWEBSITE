import { MapPin, Clock, Calendar, CalendarClock } from "lucide-react";
import { notFound } from "next/navigation";
import Link from "next/link";
import NavigationMenu from "@/components/NavigationMenu";
import Footer from "@/components/Footer";

async function fetchJobById(id: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/JobPostings/${id}`, {
    cache: "no-store",
  });
  if (!res.ok) return null;
  return res.json();
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;// Explicitly defining params as an object with id
}) {
    const { id } = await params;
  const job = await fetchJobById(id);
  if (!job) return notFound();

  return (
    <>
      <NavigationMenu />
      <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto bg-white p-10 rounded-2xl shadow-xl">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0c9e9f] mb-6">
            {job.job_title}
          </h1>
          <hr className="my-6 border-gray-300" />
          <div className="text-gray-700 mb-6 space-y-2 text-sm sm:text-base">
            <p className="flex items-center"><strong>Location:</strong> {job.job_location}</p>
          </div>

          <div className="text-gray-800 text-sm sm:text-base leading-relaxed space-y-2">
            <p><strong>Duties:</strong> {job.job_description}</p>

            {job.requirements && (
              <p><strong>Requirements:</strong> {job.requirements}</p>
            )}

            <p><strong>Job Type:</strong> {job.job_type || 'Full Time / Regular'}</p>

            {job.contact_email && (
              <p>
                <strong>Send Resume:</strong>{" "}
                <a href={`mailto:${job.contact_email}`} className="text-[#000000] hover:underline">
                  {job.contact_email}
                </a>
              </p>
            )}

            <p><strong>Job Opening:</strong> {job.post_startdate}</p>
            <p><strong>Closing Date:</strong> {job.post_enddate}</p>
          </div>

          <hr className="my-10 border-gray-300" />

          <div className="text-gray-800 text-sm sm:text-base leading-relaxed space-y-4">
            <h2 className="text-2xl font-bold text-[#019c9d]">About Edvenswa</h2>
            <p>
              Edvenswa is a technology solutions provider specializing in rapid prototyping and in building
              applications of scale. Our customer list includes startups as well as 100-year old large
              enterprises. We accelerate corporate innovation and business growth. We take a collaborative
              engineering approach to bring innovation to commercialization and to achieve global scales in
              the shortest possible time.
            </p>

            <p>
              Edvenswa was incorporated in Atlanta, GA with a primary objective of providing software
              solutions towards accelerating the innovation process at both the start-ups as well as corporates.
              Having succeeded in executing micro-projects for a few start-ups on the east coast, we expanded
              our operations to the Bay Area - the hotbed of technology innovation driven startups.
            </p>

            <div>
              <h3 className="text-lg font-semibold text-[#019c9d] mb-2">Our Expertise Includes:</h3>
              <ul className="list-disc pl-6 space-y-1">
                <li>Data Management & Integration</li>
                <li>Application Integration</li>
                <li>Mobile Application Development & Integration</li>
                <li>IOT - Smart Cities, Smart Villages</li>
                <li>Learning Management</li>
                <li>Big Data, Analytics & Data Science</li>
                <li>Robotic Process Automation (RPA)</li>
                <li>Intelligent Agents (ML/AI based)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
