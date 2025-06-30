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
 
 
 
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    if (isMobileMenuOpen) {
      setMobileSubmenuOpen(false);
      setMobileBusinessSubmenuOpen(false);
    }
  };
 
  return (
    <div className="sticky top-0 z-50 bg-white">
      <header
        className="bg-white shadow-sm relative"
        style={{ paddingTop: "10px", paddingBottom: "10px" }}
      >
        <div className="container mx-auto flex justify-between items-center relative px-4">
          {/* Logo section with two logos side by side */}
          <div className="logo z-10">
            <Link href="/">
              <div className="logo-container flex items-center space-x-3 transform transition-transform duration-300 hover:scale-105">
                <Image
                  src="/SeekVens_logo.png"
                  alt="SeekVens Logo"
                  width={50}
                  height={50}
                  className="rounded-md hover:shadow-lg transition-shadow duration-300"
                />
                <Image
                  src="/seekvens-logo.png"
                  alt="Seekvens Logo"
                  width={150}
                  height={15}
                  className="rounded-md hover:shadow-lg transition-shadow duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            </Link>
          </div>
 
          {/* Desktop navigation centered */}
          <nav className="hidden md:block absolute right-0 mr-10">
            <ul className="flex space-x-6 items-end">
              {/* <li><Link href="/" className="text-gray-600 hover:text-blue-500 transition-colors">Home</Link></li> */}
              {/* <li><Link href="/vision" className="text-gray-600 hover:text-blue-500 transition-colors">Vision</Link></li> */}
              {/* <li><Link href="/mission" className="text-gray-600 hover:text-blue-500 transition-colors">Mission</Link></li> */}
              <li>
                <Link
                  href="/Services"
                  className="text-gray-600 hover:text-blue-500 transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/Solutions"
                  className="text-gray-600 hover:text-blue-500 transition-colors"
                >
                  Solutions
                </Link>
              </li>
              <li>
                <Link
                  href="/Insights"
                  className="text-gray-600 hover:text-blue-500 transition-colors"
                >
                  Insights
                </Link>
              </li>
              {/* <li><Link href="/blog" className="text-gray-600 hover:text-blue-500 transition-colors">Blog</Link></li> */}
              {/* <li><Link href="/events" className="text-gray-600 hover:text-blue-500 transition-colors">Events</Link></li> */}
              {/* <li><Link href="/contact-us" className="text-gray-600 hover:text-blue-500 transition-colors">Contact</Link></li> */}
              <li
                className="relative group"
                onClick={() => setShowSubmenu((prev) => !prev)}
              >
                <button className="flex items-center text-gray-600 hover:text-blue-500 transition-colors">
                  Company{" "}
                  {showSubmenu ? (
                    <ChevronUp className="ml-1 w-4 h-4" />
                  ) : (
                    <ChevronDown className="ml-1 w-4 h-4" />
                  )}
                </button>
                {showSubmenu && (
                  <ul className="absolute top-full right-[0px] mt-1 w-40 bg-white shadow-lg rounded-md z-50">
                    {/* <li>
                      <Link
                        href="/vision"
                        className="block px-4 py-2 hover:bg-blue-50 text-gray-700"
                      >
                        Vision
                      </Link>
                    </li> */}
                    <li>
                      <Link
                        href="/about-us"
                        className="block px-4 py-2 hover:bg-blue-50 text-gray-700"
                      >
                        About
                      </Link>
                    </li>
                    {/* <li>
                      <Link
                        href="/mission"
                        className="block px-4 py-2 hover:bg-blue-50 text-gray-700"
                      >
                        Mission
                      </Link>
                    </li> */}
                    <li>
                      <Link
                        href="/contact-us"
                        className="block px-4 py-2 hover:bg-blue-50 text-gray-700"
                      >
                        Contact
                      </Link>
                    </li>
                  </ul>
                )}
              </li>
            </ul>
          </nav>
 
          {/* Mobile menu toggle button */}
          <button
            className="md:hidden text-gray-600 hover:text-blue-500 focus:outline-none transition-colors"
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
 
        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white shadow-md">
            <ul className="flex flex-col space-y-4 p-4">
              {/* <li><Link href="/" className="text-gray-600 hover:text-blue-500 transition-colors" onClick={toggleMobileMenu}>Home</Link></li> */}
              {/* <li><Link href="/vision" className="text-gray-600 hover:text-blue-500 transition-colors" onClick={toggleMobileMenu}>Vision</Link></li> */}
              {/* <li><Link href="/mission" className="text-gray-600 hover:text-blue-500 transition-colors" onClick={toggleMobileMenu}>Mission</Link></li> */}
              <li>
                <Link
                  href="/Services"
                  className="text-gray-600 hover:text-blue-500 transition-colors"
                  onClick={toggleMobileMenu}
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/Solutions"
                  className="text-gray-600 hover:text-blue-500 transition-colors"
                  onClick={toggleMobileMenu}
                >
                  Solutions
                </Link>
              </li>
              <li>
                <Link
                  href="/Insights"
                  className="text-gray-600 hover:text-blue-500 transition-colors"
                  onClick={toggleMobileMenu}
                >
                  Insights
                </Link>
              </li>
              {/* <li><Link href="/blog" className="text-gray-600 hover:text-blue-500 transition-colors" onClick={toggleMobileMenu}>Blog</Link></li> */}
              {/* <li><Link href="/events" className="text-gray-600 hover:text-blue-500 transition-colors" onClick={toggleMobileMenu}>Events</Link></li> */}
              {/* <li><Link href="/contact-us" className="text-gray-600 hover:text-blue-500 transition-colors" onClick={toggleMobileMenu}>Contact</Link></li> */}
              <li>
                <button
                  onClick={() =>
                    setMobileBusinessSubmenuOpen(!mobileBusinessSubmenuOpen)
                  }
                  className="flex items-center justify-between w-full text-left text-gray-600 hover:text-blue-500"
                >
                  Company{" "}
                  {mobileBusinessSubmenuOpen ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
                {mobileBusinessSubmenuOpen && (
                  <ul className="pl-4 mt-2 space-y-2">
                    <li>
                      <Link
                        href="/vision"
                        className="text-gray-600 hover:text-blue-500"
                        onClick={toggleMobileMenu}
                      >
                        Vision
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/mission"
                        className="text-gray-600 hover:text-blue-500"
                        onClick={toggleMobileMenu}
                      >
                        Mission
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/contact-us"
                        className="text-gray-600 hover:text-blue-500"
                        onClick={toggleMobileMenu}
                      >
                        Contact
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/about-us"
                        className="text-gray-600 hover:text-blue-500 "
                        onClick={toggleMobileMenu}
                      >
                        About
                      </Link>
                    </li>
                  </ul>
                )}
              </li>
            </ul>
          </div>
        )}
      </header>
    </div>
  );
}