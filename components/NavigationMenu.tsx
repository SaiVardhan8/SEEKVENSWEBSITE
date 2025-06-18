"use client";
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X, ChevronDown, ChevronUp } from 'lucide-react';

export default function NavigationMenu() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showSubmenu, setShowSubmenu] = useState(false);
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState(false);
  const [mobileBusinessSubmenuOpen, setMobileBusinessSubmenuOpen] = useState(false);

  const submenuItems = [
    { name: 'Board of Directors', href: '/Investors/board-of-directors' },
    { name: 'Financials', href: '/Investors/financials' },
    { name: 'Contacts', href: '/Investors/contacts' },
    { name: 'Rights Issue', href: '/Investors/rights-issue' },
    { name: 'Announcements', href: '/Investors/announcements' },
    { name: 'Policies', href: '/Investors/policies' },
    { name: 'Annual Reports', href: '/Investors/annual-reports' },
    { name: 'Preferential Issue', href: '/Investors/preferential-issue' },
  ];

  const businessSubmenuItems = [
    { name: 'Information Technology', href: '/tech' },
    { name: 'EPC', href: '/epc' },
    { name: 'Holistic Healthcare', href: '/healthcare' },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    if (isMobileMenuOpen) {
      setMobileSubmenuOpen(false);
      setMobileBusinessSubmenuOpen(false);
    }
  };

  {businessSubmenuItems.map((item, index) => (
    <a
      target='_blank'
      key={index}
      href={item.href}
      className="block px-4 py-2 text-sm text-gray-700 hover:bg-teal-50 hover:text-teal-600 transition-colors"
    >
      {item.name}
    </a>
  ))}
  
  // And in your mobile navigation:
  {businessSubmenuItems.map((item, index) => (
    <a
      target='_blank'
      key={index}
      href={item.href}
      className="block py-2 text-sm text-gray-600 hover:text-blue-500 transition-colors"
      onClick={toggleMobileMenu} // Close mobile menu on click
    >
      {item.name}
    </a>
  ))}

  return (
    <div className="sticky top-0 z-50 bg-white">
      <header className="bg-white shadow-sm relative" style={{ paddingTop: '10px', paddingBottom: '10px' }}>
        <div className="container mx-auto flex justify-between items-center relative px-4">
          {/* Logo aligned left */}
          <div className="logo z-10">
            <Link href="/">
              <div className="logo-container relative transform transition-transform duration-300 hover:scale-105">
                 <Image
                  src="/SeekVens_logo.png"
                  alt="Edvenswa Logo"
                  width={60}
                  height={15}
                  className="rounded-md hover:shadow-lg transition-shadow duration-300"
                />
                <Image
                  src="/seekvens-logo.png"
                  alt="Edvenswa Logo"
                  width={60}
                  height={15}
                  className="rounded-md hover:shadow-lg transition-shadow duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            </Link>
          </div>

          {/* Desktop navigation centered */}
          <nav className="hidden md:block absolute left-1/2 transform -translate-x-1/2">
            <ul className="flex space-x-6 items-start">
              <li><Link href="/" className="text-gray-600 hover:text-blue-500">Home</Link></li>

              {/* Business Menu */}
              <div className="relative mb-1 group ">
                <Link href="/business" className="text-gray-600 hover:text-blue-500 py-5">
                  Business
                </Link>
                <div className="absolute top-full left-0 mt-1 w-64 bg-white shadow-lg rounded-md border z-50 opacity-0 group-hover:opacity-100 group-hover:visible invisible transition-opacity duration-300">
                  <div className="py-2">
                    {businessSubmenuItems.map((item, index) => (
                      <a
                        target='_blank'
                        key={index}
                        href={item.href}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-teal-50 hover:text-teal-600 transition-colors"
                      >
                        {item.name}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <li><Link href="/about-us" className="text-gray-600 hover:text-blue-500">Vision</Link></li>
             
              <li><Link href="/contact-us" className="text-gray-600 hover:text-blue-500">Mission</Link></li>
              <li><Link href="/blog" className="text-gray-600 hover:text-blue-500">Services</Link></li>
              <li><Link href="/JobPostings" className="text-gray-600 hover:text-blue-500">About</Link></li>
               <li><Link href="/Test" className="text-gray-600 hover:text-blue-500">Contact</Link></li>

              {/* Investors Menu with hover effect */}
              {/* /*<div className="relative mb-1 group"> 
                <Link href="/Investors" className="text-gray-600 hover:text-blue-500 pb-5">
                  Investors
                </Link>
               
                <div className="absolute top-full left-0 mt-1 w-64 bg-white shadow-lg rounded-md border z-50 opacity-0 group-hover:opacity-100 group-hover:visible invisible transition-opacity duration-300">
                  <div className="py-2">
                    {submenuItems.map((item, index) => (
                      <Link
                        key={index}
                        href={item.href}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-teal-50 hover:text-teal-600 transition-colors"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>*/ }
              

            </ul>
          </nav>

          {/* Mobile menu toggle button */}
          <button
            className="md:hidden text-gray-600 hover:text-blue-500 focus:outline-none"
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white shadow-md">
            <ul className="flex flex-col space-y-4 p-4">
              <li><Link href="/" className="text-gray-600 hover:text-blue-500" onClick={toggleMobileMenu}>Home</Link></li>

              {/* Mobile Business Submenu */}
              <li>
                <div className="border-t border-gray-200 pt-2 mt-2">
                  <button
                    onClick={() => setMobileBusinessSubmenuOpen(!mobileBusinessSubmenuOpen)}
                    className="flex items-center justify-between w-full py-2 text-gray-600 hover:text-blue-500 transition-colors"
                  >
                    <span>Business</span>
                    {mobileBusinessSubmenuOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>

                  {mobileBusinessSubmenuOpen && (
                    <div className="mt-2 ml-4 space-y-1 border-l-2 border-blue-100 pl-4">
                      {businessSubmenuItems.map((item, index) => (
                        <a
                          target='_blank'
                          key={index}
                          href={item.href}
                          className="block py-2 text-sm text-gray-600 hover:text-blue-500 transition-colors"
                          onClick={toggleMobileMenu}
                        >
                          {item.name}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </li>

              <li><Link href="/about-us" className="text-gray-600 hover:text-blue-500" onClick={toggleMobileMenu}>Vision</Link></li>
              <li><Link href="/Careers" className="text-gray-600 hover:text-blue-500" onClick={toggleMobileMenu}>Mission</Link></li>
              <li><Link href="/contact-us" className="text-gray-600 hover:text-blue-500" onClick={toggleMobileMenu}>Services</Link></li>
              <li><Link href="/blog" className="text-gray-600 hover:text-blue-500" onClick={toggleMobileMenu}>About</Link></li>
              <li><Link href="/JobPostings" className="text-gray-600 hover:text-blue-500" onClick={toggleMobileMenu}>Contact</Link></li>

              {/* Mobile Investors Submenu */}
              <li>
                <div className="border-t border-gray-200 pt-2 mt-2">
                  <button
                    onClick={() => setMobileSubmenuOpen(!mobileSubmenuOpen)}
                    className="flex items-center justify-between w-full py-2 text-gray-600 hover:text-blue-500 transition-colors"
                  >
                    <span>Investors</span>
                    {mobileSubmenuOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>

                  {mobileSubmenuOpen && (
                    <div className="mt-2 ml-4 space-y-1 border-l-2 border-blue-100 pl-4">
                      {submenuItems.map((item, index) => (
                        <Link
                          key={index}
                          href={item.href}
                          className="block py-2 text-sm text-gray-600 hover:text-blue-500 transition-colors"
                          onClick={toggleMobileMenu}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            </ul>
          </div>
        )}
      </header>
    </div>
  );
}