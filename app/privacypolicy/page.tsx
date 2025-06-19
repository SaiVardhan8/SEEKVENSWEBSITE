// app/privacy-policy/page.tsx (or pages/privacy-policy.tsx for older Next.js)

import React from 'react';
import NavigationMenu from '@/components/NavigationMenu';
import Footer from '@/components/Footer';

const PrivacyPolicyPage: React.FC = () => {
  return (
    <>
    <NavigationMenu />
    <div className="container mx-auto p-8 ">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold">Privacy Policy</h1>
      </div>

      {/* What information do we collect? */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">1. Introduction</h2>
        <p className="text-gray-700">
          Seekvens.ai ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our enterprise data services and AI-powered solutions.
        </p>
      </section>

      {/* How do we collect information? */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">2. Information We Collect</h2>
        <h3 className="text-xl font-semibold mb-3">2.1 Personal Information</h3>
        <ul className="list-disc pl-6 mb-4"><li>Name and contact information</li><li>Business information</li><li>Login credentials</li><li>Payment information</li></ul>
        <h3 className="text-xl font-semibold mb-3">2.2 Usage Data</h3>
        <ul className="list-disc pl-6 mb-4"><li>System logs and metrics</li><li>Performance data</li><li>Analytics information</li><li>Technical data about your infrastructure</li></ul>
      </section>

      

      {/* Confidentiality */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">3. How We Use Your Information</h2>
        <ul className="list-disc pl-6"><li>Provide and maintain our services</li><li>Improve and optimize our solutions</li><li>Communicate with you about our services</li><li>Process your transactions</li><li>Comply with legal obligations</li><li>Detect and prevent security incidents</li></ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">4. Data Security</h2>
        <p>We implement appropriate technical and organizational measures to protect your information, including:</p>  
        <ul className="list-disc pl-6"><li>Encryption of data in transit and at rest</li><li>Access controls and authentication</li><li>Regular security assessments</li><li>Employee training on data protection</li></ul>
      </section>

      {/* Making a complaint */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">5. Data Retention</h2>
        <p>We retain your information for as long as necessary to provide our services and comply with legal obligations. When we no longer need the information, we securely delete or anonymize it.</p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">6. Your Rights</h2>
        <p>You have the right to:</p>
        <ul className="list-disc pl-6"><li>Access your personal information</li><li>Correct inaccurate data</li><li>Request deletion of your data</li><li>Object to processing of your data</li><li>Request data portability</li></ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">7. Contact Us</h2>
        <p>If you have any questions about this Privacy Policy, please contact us at:</p>
        <p className="mt-4">Email: <a href="mailto:privacy@seekvens.ai" className="text-teal-600 hover:text-teal-700">privacy@seekvens.ai</a></p>
      </section>

    </div>
    <Footer />
    </>
  );
};

export default PrivacyPolicyPage;