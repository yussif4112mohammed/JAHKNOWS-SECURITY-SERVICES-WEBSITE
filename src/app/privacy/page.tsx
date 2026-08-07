import type { Metadata } from "next";
import { COMPANY } from "@/lib/constants";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy and data protection guidelines for JAH Security Solutions.",
};

export default function PrivacyPage() {
  return (
    <>
      <section className="relative pt-36 pb-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 font-heading text-slate-900">
            Privacy Policy
          </h1>
          <p className="text-lg text-slate-600">
            Last Updated: August 2026
          </p>
        </div>
      </section>

      <section className="section-py bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-slate prose-blue max-w-none">
          <p className="text-slate-600 leading-relaxed mb-6">
            At {COMPANY.name}, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4 font-heading">1. Information We Collect</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            We may collect personal identification information from Users in a variety of ways, including, but not limited to, when Users visit our site, fill out a form (such as the quote request or newsletter subscription), and in connection with other activities, services, features, or resources we make available.
          </p>
          <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
            <li><strong>Personal Data:</strong> Name, email address, phone number, and physical address provided voluntarily.</li>
            <li><strong>Usage Data:</strong> Information on how the website is accessed and used, which may include your computer's Internet Protocol address (IP address), browser type, browser version, and pages visited.</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4 font-heading">2. How We Use Collected Information</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            {COMPANY.name} may collect and use Users' personal information for the following purposes:
          </p>
          <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
            <li>To respond to customer service requests and provide technical support.</li>
            <li>To process your request for a quote and arrange site inspections.</li>
            <li>To send periodic emails or newsletters (only if you opted in).</li>
            <li>To improve our website and services based on feedback and usage metrics.</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4 font-heading">3. How We Protect Your Information</h2>
          <p className="text-slate-600 leading-relaxed mb-6">
            We adopt appropriate data collection, storage, and processing practices and security measures to protect against unauthorized access, alteration, disclosure, or destruction of your personal information, username, password, transaction information, and data stored on our Site.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4 font-heading">4. Sharing Your Personal Information</h2>
          <p className="text-slate-600 leading-relaxed mb-6">
            We do not sell, trade, or rent Users' personal identification information to others. We may share generic aggregated demographic information not linked to any personal identification information regarding visitors and users with our business partners, trusted affiliates, and advertisers for the purposes outlined above.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4 font-heading">5. Your Acceptance of These Terms</h2>
          <p className="text-slate-600 leading-relaxed mb-6">
            By using this Site, you signify your acceptance of this policy. If you do not agree to this policy, please do not use our Site. Your continued use of the Site following the posting of changes to this policy will be deemed your acceptance of those changes.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4 font-heading">6. Contacting Us</h2>
          <p className="text-slate-600 leading-relaxed mb-6">
            If you have any questions about this Privacy Policy, the practices of this site, or your dealings with this site, please contact us at:
            <br /><br />
            <strong>{COMPANY.name}</strong><br />
            {COMPANY.address.street}, {COMPANY.address.area}<br />
            {COMPANY.address.city}, {COMPANY.address.country}<br />
            Email: <a href={`mailto:${COMPANY.email}`} className="text-brand hover:underline">{COMPANY.email}</a><br />
            Phone: {COMPANY.phones.ghana[0]}
          </p>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
