"use client"
import React from 'react';
import NavigationMenu from '@/components/NavigationMenu';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';


export default function newsroom() {
    return (
        <section>
            <NavigationMenu />
            <div>
            <div className="pt-20 text-center my-10">
                <h2 className="inline-block uppercase tracking-wider text-gray-800 font-semibold bg-gray-200 px-2">
                    UniOne WorkForce
                </h2>
                <img className="px-6 pt-10 mx-auto" src="/UniOne.png" alt=""  />
            </div>
            
            <div className='text-center'>
                <h2 className="inline-block uppercase text-teal-500 font-semibold px-2 text-xl">UniOne</h2>
            </div>

            <div className='text-md px-10 space-y-4 py-6 text-grey-500'>
                <p>UniOne is a unique mobile app with the web interface for resource monitoring using facial recognition and geolocation features.</p>

                <p>UniOne captures the timestamps for attendance and timesheet reporting for enterprises whose workforce are remotely located.
                    Using its unique combination of advanced features such as facial recognition and geo-location tracking, the app provides an effective resource management process for large enterprises having distributed work locations. 
                    The mobile interface makes it easy for the workforce while reporting.</p>

                <h2 className="text-xl font-semibold text-teal-500 mt-6 mb-3 italic">
                    <span className="underline">Applications</span>
                </h2>

                <p>Typically, the app can be deployed for workforce management, capturing real-time attendance management, automating the timesheets, security systems for enterprises, industrial units, commercial/office space security, traveling salesman, industrial units, warehouses etc.</p>

                <h2 className="text-xl font-semibold text-teal-500 mt-6 mb-3 italic"><span className="underline">Tools & Software Systems</span></h2>

                <p>Developed using the modern technology stack – Ionic, MongoDB, Node.js and AngularJS etc., the system can be integrated with</p>
            </div>

            <ul className="list-none space-y-3 px-10 pb-10">
                <li className="flex items-start">
                    <div className="bg-teal-500 text-white w-6 h-6 flex items-center justify-center rounded-full mr-3 text-sm font-bold">
                    &gt;
                    </div>
                    <span>Enterprise Resource Planning Systems(ERP)</span>
                </li>
                <li className="flex items-start">
                    <div className="bg-teal-500 text-white w-6 h-6 flex items-center justify-center rounded-full mr-3 text-sm font-bold">
                    &gt;
                    </div>
                    <span>Human Resource Management (HRM)</span>
                </li>
                <li className="flex items-start">
                    <div className="bg-teal-500 text-white w-6 h-6 flex items-center justify-center rounded-full mr-3 text-sm font-bold">
                    &gt;
                    </div>
                    <span>Customer Relationship Management (CRM) systems</span>
                </li>
                <li className="flex items-start">
                    <div className="bg-teal-500 text-white w-6 h-6 flex items-center justify-center rounded-full mr-3 text-sm font-bold">
                    &gt;
                    </div>
                    <span>Labor Management Systems (LMS)</span>
                </li>
                <li className="flex items-start">
                    <div className="bg-teal-500 text-white w-6 h-6 flex items-center justify-center rounded-full mr-3 text-sm font-bold">
                    &gt;
                    </div>
                    <span>Warehouse Management Systems (WMS)</span>
                </li>
                <li className="flex items-start">
                    <div className="bg-teal-500 text-white w-6 h-6 flex items-center justify-center rounded-full mr-3 text-sm font-bold">
                    &gt;
                    </div>
                    <span>Supply Chain and Logistics Management Systems (SCM)</span>
                </li>
            </ul>
            <div className='px-4'>
            <ContactForm />
            </div>
            <Footer />
            </div>
        </section>
    );
}