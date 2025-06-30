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
          <div className="grid md:grid-cols-4 gap-8 pl-5">
            <div>
              <div className="logo z-10">
                <Link href="/">
                  <div className="logo-container flex items-center space-x-2">
                    <Image
                      src="/SeekVens_logo.png"
                      alt="SeekVens Logo"
                      width={30}
                      height={30}
                      className="rounded-md hover:shadow-lg transition-shadow duration-300"
                    />
                    <Image
                      src="/seekvens-logo.png"
                      alt="Seekvens Logo"
                      width={150}
                      height={15}
                      className="rounded-md hover:shadow-lg transition-shadow duration-300"
                    />
                    {/* <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500"></div> */}
                  </div>
                </Link>
              </div>
              <p className="text-gray-400 p-2">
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
                {/* <li><a href="/vision">Vision</a></li> */}
                {/* <li><a href="/mission">Mission</a></li> */}
                <li><a href="/Services">Services</a></li>
                <li><a href="/Solutions">Solutions</a></li>
                <li><a href="/Insights">Insights</a></li>
                <li><a href="/blog">Blog</a></li>
                {/* <li><a href="/events">Events</a></li> */}

              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-gray-400">
                <a
                  href="mailto:sales@seekvens.ai?subject=Contact%20Enquiry"
                  className="text-xl text-teal-400 hover:text-teal-300 mb-8 block"
                >
                  sales@seekvens.ai
                </a>

                <a
                  href="mailto:sales@seekvens.ai?subject=Contact%20Enquiry"
                  className="inline-block bg-teal-500 hover:bg-teal-400 text-white px-6 py-2 rounded-md font-medium transition-colors"
                >
                  Contact Us
                </a>
              </div>
            </div>

          </div>

          <div className="container text-white mx-auto mt-8 pt-4 border-t border-gray-700 text-center text-gray-500 text-sm flex flex-col md:flex-row justify-center items-center gap-4">
            <p>&copy; Seekvens All rights reserved</p>
            <div className="flex items-center space-x-4">
              <a href="/terms" className="hover:text-white transition-colors duration-200">Terms & Conditions</a>
              <a href="/privacypolicy" className="hover:text-white transition-colors duration-200">Privacy Policy</a>

            </div>


          </div>
          <div className='container text-white mx-auto  pt-4   border-gray-700 text-center text-gray-500 text-sm flex flex-col md:flex-row justify-center items-center gap-4'>
            <p>  Seekvens.ai is an  <a
              href="https://edvenswa.com/"
              className="text-teal-400 font-bold"
              target="_blank"
              rel="noopener noreferrer"
            >
              Edvenswa
            </a>{" "} company</p>
          </div>

        </div>
      </footer>




      {/* Contact Info & Copyright */}



    </section>
  );
}