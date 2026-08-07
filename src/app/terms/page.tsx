import type { Metadata } from "next";
import { COMPANY } from "@/lib/constants";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms and conditions for using JAH Security Solutions services and website.",
};

export default function TermsPage() {
  return (
    <>
      <section className="relative pt-36 pb-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 font-heading text-slate-900">
            Terms of Service
          </h1>
          <p className="text-lg text-slate-600">
            Last Updated: August 2026
          </p>
        </div>
      </section>

      <section className="section-py bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-slate prose-blue max-w-none">
          <p className="text-slate-600 leading-relaxed mb-6">
            Welcome to {COMPANY.name}. By accessing our website or utilizing our services, you agree to be bound by the following Terms and Conditions. Please read them carefully.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4 font-heading">1. Services Provided</h2>
          <p className="text-slate-600 leading-relaxed mb-6">
            {COMPANY.name} provides professional security system installations, including CCTV, electric fencing, access control, IT networking, and maintenance services. All services are subject to an agreed-upon proposal, scope of work, and formal contract before commencement.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4 font-heading">2. Quotations and Pricing</h2>
          <p className="text-slate-600 leading-relaxed mb-6">
            All free quotes and proposals provided by {COMPANY.name} remain valid for 30 days from the date of issue unless stated otherwise. Prices are subject to change if the scope of work is altered by the client after the initial agreement.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4 font-heading">3. Payment Terms</h2>
          <p className="text-slate-600 leading-relaxed mb-6">
            A deposit is typically required prior to the procurement of equipment and commencement of installation. The specific payment schedule will be detailed in your individual contract. Final payment is due upon practical completion and handover of the installed system. All equipment remains the property of {COMPANY.name} until full payment is received.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4 font-heading">4. Warranties</h2>
          <p className="text-slate-600 leading-relaxed mb-6">
            We provide a standard warranty on workmanship for all installations. Equipment warranties are provided by the respective manufacturers (e.g., Hikvision, Dahua). Warranties do not cover damage caused by power surges, lightning, vandalism, unauthorized tampering, or acts of God. We strongly recommend our clients install appropriate power protection devices (AVS/UPS).
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4 font-heading">5. Limitation of Liability</h2>
          <p className="text-slate-600 leading-relaxed mb-6">
            While {COMPANY.name} designs and installs systems to deter and detect unauthorized activity, no security system can absolutely guarantee the prevention of theft, loss, or property damage. We shall not be held liable for any direct, indirect, incidental, or consequential damages resulting from a security breach or system failure.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4 font-heading">6. User Responsibilities</h2>
          <p className="text-slate-600 leading-relaxed mb-6">
            The client is responsible for obtaining any necessary permits or permissions from landlords, local authorities, or neighbors required for the installation of security equipment (such as external cameras or electric fencing) on their premises.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4 font-heading">7. Changes to Terms</h2>
          <p className="text-slate-600 leading-relaxed mb-6">
            We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We encourage users to frequently check this page for any changes.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4 font-heading">8. Contact Information</h2>
          <p className="text-slate-600 leading-relaxed mb-6">
            Questions about the Terms of Service should be sent to us at:
            <br /><br />
            <strong>{COMPANY.name}</strong><br />
            Email: <a href={`mailto:${COMPANY.email}`} className="text-brand hover:underline">{COMPANY.email}</a><br />
            Phone: {COMPANY.phones.ghana[0]}
          </p>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
