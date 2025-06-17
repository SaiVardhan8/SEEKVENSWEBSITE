"use client";
import Link from 'next/link';
import { Send, ArrowUp, Linkedin, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <section>
      {/* Footer Solutions, Products, Services */}
      <div className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* Solutions Column */}
            <div className="w-full">
              <h3 className="text-xl font-semibold mb-4">Solutions</h3>
              <div className="grid grid-cols-2 gap-2">
                <ul className="space-y-2">
                  <li><Link href="/tech/solutions/CRM" className="text-gray-400 hover:text-white text-sm">CRM</Link></li>
                  <li><a href="/tech/solutions/MarketingAndAdvertising" className="text-gray-400 hover:text-white text-sm">Marketing & Advertising</a></li>
                  <li><a href="/tech/solutions/HR" className="text-gray-400 hover:text-white text-sm">Human Resources</a></li>
                  <li><a href="/tech/solutions/E-Learning" className="text-gray-400 hover:text-white text-sm">E-Learning</a></li>
                  <li><a href="/tech/solutions/Document-Management" className="text-gray-400 hover:text-white text-sm">Document Management</a></li>
                  <li><a href="/tech/solutions/SupplyChainManagement" className="text-gray-400 hover:text-white text-sm">Supply Chain Management</a></li>
                  <li><a href="/tech/solutions/Fleet-Management" className="text-gray-400 hover:text-white text-sm">Fleet Management</a></li>
                  <li><a href="/tech/solutions/financial-management" className="text-gray-400 hover:text-white text-sm">Financial Management</a></li>
                </ul>
                <ul className="space-y-2">
                  <li><a href="/tech/solutions/ERP" className="text-gray-400 hover:text-white text-sm">ERP</a></li>
                  <li><a href="/tech/solutions/OM" className="text-gray-400 hover:text-white text-sm">Operations Management</a></li>
                  <li><a href="/tech/solutions/Asset-Management" className="text-gray-400 hover:text-white text-sm">Asset Management</a></li>
                  <li><a href="/tech/solutions/ProjectManagement" className="text-gray-400 hover:text-white text-sm">Project Management</a></li>
                  <li><a href="/tech/solutions/Services/data-analytics-Two" className="text-gray-400 hover:text-white text-sm">Data Analytics</a></li>
                  <li><a href="/tech/solutions/E-Commarce" className="text-gray-400 hover:text-white text-sm">E-Commerce</a></li>
                  <li><a href="/tech/solutions/web-portal" className="text-gray-400 hover:text-white text-sm">Web Portals</a></li>
                  <li><a href="/tech/solutions/CMS" className="text-gray-400 hover:text-white text-sm">CMS</a></li>
                </ul>
              </div>
            </div>

            {/* Products Column */}
            <div className="w-full text-center md:text-left">
              <h3 className="text-xl font-semibold mb-4">Products</h3>
              <ul className="space-y-2">
                <li><a href="/tech/products/EmPortal" className="text-gray-400 hover:text-white text-sm">EmPortal</a></li>
                <li><a href="/tech/products/EdVision" className="text-gray-400 hover:text-white text-sm">EdVision</a></li>
                <li><a href="/tech/products/scool" className="text-gray-400 hover:text-white text-sm">Scool</a></li>
                <li><a href="/tech/products/ThinkAyurvedaFirst" className="text-gray-400 hover:text-white text-sm">ThinkAyurvedaFirst</a></li>
                 <li><a href="/tech/products/z-security" className="text-gray-400 hover:text-white text-sm">Z-Security</a></li>
            
              </ul>
            </div>

            {/* Services Column */}
            <div className="w-full">
              <h3 className="text-xl font-semibold mb-4">Services</h3>
              <div className="grid grid-cols-2 gap-2">
                <ul className="space-y-2">
                  <li><a href="/tech/services/software-development" className="text-gray-400 hover:text-white text-sm">Software Development</a></li>
                  <li><a href="/tech/services/TestingAndQA" className="text-gray-400 hover:text-white text-sm">Testing and QA</a></li>
                  <li><a href="/tech/services/ApplicationServices" className="text-gray-400 hover:text-white text-sm">Application Services</a></li>
                  <li><a href="/tech/services/ui-ux-design" className="text-gray-400 hover:text-white text-sm">UI/UX Design</a></li>
                  <li><a href="/tech/services/infrastructure-services" className="text-gray-400 hover:text-white text-sm">Infrastructure Services</a></li>
                  <li><a href="/tech/services/data-analytics-Two" className="text-gray-400 hover:text-white text-sm">Data Analytics</a></li>
                </ul>
                <ul className="space-y-2">
                  <li><a href="/tech/services/digital-transformation" className="text-gray-400 hover:text-white text-sm">Digital Transformation</a></li>
                  <li><a href="/tech/services/Managed-IT-Services" className="text-gray-400 hover:text-white text-sm">Managed IT Services</a></li>
                  <li><a href="/tech/services/it-outsourcing" className="text-gray-400 hover:text-white text-sm">IT Outsourcing</a></li>
                  <li><a href="/tech/services/it-consulting" className="text-gray-400 hover:text-white text-sm">IT Consulting</a></li>
                  <li><a href="/tech/services/it-support" className="text-gray-400 hover:text-white text-sm">IT Support</a></li>
                  <li><a href="/tech/services/cybersecurity" className="text-gray-400 hover:text-white text-sm">Cybersecurity</a></li>
                </ul>
              </div>
            </div>
          </div>
          {/* <div className="mt-12 bg-gray-900 text-gray-100 p-6 rounded-lg shadow-lg max-w-xl mx-auto">
            <div className="mb-4">
              <h3 className="text-lg font-semibold mb-1">Stay Updated</h3>
              <p className="text-sm text-gray-400">
                Unlock exclusive updates and insights. Subscribe now to stay in the loop.
              </p>
            </div>

            <div className="flex items-start gap-3 mb-4">
              <input type="checkbox" id="privacy-consent" className="mt-1 accent-teal-500" />
              <label htmlFor="privacy-consent" className="text-xs text-gray-400 leading-snug">
                I agree to the <a href="/privacy" className="text-teal-400 underline">Privacy Policy</a> and give permission to process my personal data as described.
              </label>
            </div>

            <button className="bg-teal-500 hover:bg-teal-600 transition-colors text-white px-5 py-2 rounded-md text-sm font-medium flex items-center">
              <Send className="h-4 w-4 mr-2" />
              Subscribe
            </button>
          </div> */}

        </div>
      </div>

      {/* Contact Info & Copyright */}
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
      <button 
        className="fixed bottom-6 right-6 bg-teal-500 text-white p-3 rounded-full shadow-lg hover:bg-teal-600"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
      </div>

      
    </section>
  );
}