"use client";
import Link from 'next/link';
import { Send, ArrowUp, Linkedin, Twitter, Facebook } from 'lucide-react';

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
                  <span className="text-white font-bold text-sm">S</span>
                </div>
                <span className="font-semibold">SOFTWAIRS</span>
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
                <li><a href="/about-us">About Us</a></li>
                <li><a href="/Careers">Careers</a></li>
                <li><a href="/contact-us">Contact</a></li>
                <li><a href="/blog">Blog</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-gray-400">
                <p>+966 11 123 4567</p>
                <p>info@softwairs.ai</p>
                <p>Riyadh, Saudi Arabia</p>
              </div>
            </div>
          </div>
          
          <div className="container mx-auto mt-8 pt-4 border-t border-gray-700 text-center text-gray-500 text-sm flex flex-col md:flex-row justify-center items-center gap-4">
          <p>&copy; 2007-2025 Seekvens All rights reserved</p>
          <div className="flex items-center space-x-4">
            <a href="/terms" className="hover:text-white transition-colors duration-200">Terms & Conditions</a>
            <a href="/privacypolicy" className="hover:text-white transition-colors duration-200">Privacy Policy</a>
          </div>
        </div>
        </div>
      </footer>
          
     
   

      {/* Contact Info & Copyright */}
     

      
    </section>
  );
}