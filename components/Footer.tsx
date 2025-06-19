"use client";
import Link from 'next/link';
import { Send, ArrowUp, Linkedin, Twitter, Facebook } from 'lucide-react';
import Image from 'next/image';

export default function Footer() {
  return (
    <section>
      {/* Footer Solutions, Products, Services */}

      <footer className="bg-gray-800 text-white py-12 px-6">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-teal-600 rounded flex items-center justify-center">
                  <Image
                    src="/SeekVens_logo.png"
                    alt="SeekVens Logo"
                    width={50}
                    height={50}
                    className="rounded-md hover:shadow-lg transition-shadow duration-300"
                  />
                </div>
                <span className="font-semibold">Seekvens</span>
              </div>
              <p className="text-gray-400">
                Transforming enterprises through intelligent data solutions and AI innovation.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Data Pipeline Creation</li>
                <li>AI & Machine Learning</li>
                <li>Predictive Analytics</li>
                <li>Data Integration</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/vision">Vision</a></li>
                <li><a href="/mision">Mission</a></li>
                <li><a href="/Services">Services</a></li>
                <li><a href="/events">Events</a></li>
                <li><a href="/blog">Blog</a></li>
                <li><a href="/about-us">About Us</a></li>
                <li><a href="/contact-us">Contact</a></li>

              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-gray-400">

                <p className='text-teal-400 font-bold'>sales@seekvens.ai</p>
                <p>Hyderabad,India</p>
              </div>
            </div>
          </div>

          <div className="container text-white mx-auto mt-8 pt-4 border-t border-gray-700 text-center text-gray-500 text-sm flex flex-col md:flex-row justify-center items-center gap-4">
            <p>&copy; 2007-2025 Seekvens All rights reserved</p>
            <div className="flex items-center space-x-4">
              <a href="/terms" className="hover:text-white transition-colors duration-200">Terms & Conditions</a>
              <a href="/privacypolicy" className="hover:text-white transition-colors duration-200">Privacy Policy</a>

            </div>


          </div>
          <div className='container text-white mx-auto  pt-4   border-gray-700 text-center text-gray-500 text-sm flex flex-col md:flex-row justify-center items-center gap-4'>
            <p>  Seekvens.ai is an <span className='text-teal-400 font-bold'>Edvenswa</span> company</p>
          </div>

        </div>
      </footer>




      {/* Contact Info & Copyright */}



    </section>
  );
}