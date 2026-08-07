import Link from "next/link";
import { Shield, Phone, MessageCircle, ChevronRight } from "lucide-react";
import { COMPANY } from "@/lib/constants";

export function FinalCTA() {
  return (
    <section
      className="py-24 relative overflow-hidden bg-white"
      aria-labelledby="cta-heading"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Icon */}
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-8 bg-brand shadow-md"
          aria-hidden="true"
        >
          <Shield className="w-10 h-10 text-white" />
        </div>

        <h2
          id="cta-heading"
          className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-slate-900 font-heading"
        >
          Protect What
          <br />
          <span className="text-brand">Matters Most</span>
        </h2>

        <p className="text-xl mb-12 leading-relaxed max-w-2xl mx-auto text-slate-600">
          Request your free security assessment today. No pressure, no obligation — just expert
          advice tailored to your property and budget.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4 justify-center mb-16">
          <Link href="/quote" className="btn-primary px-8 py-4 text-base shadow-sm hover:shadow-md">
            <span>Request Free Assessment</span>
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </Link>
          <a
            href={`tel:${COMPANY.phones.ghana[0]}`}
            className="btn-outline px-8 py-4 text-base bg-white"
          >
            <Phone className="w-5 h-5" aria-hidden="true" />
            <span>Call {COMPANY.phones.ghana[0]}</span>
          </a>
          <a
            href={COMPANY.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp px-8 py-4 text-base shadow-sm hover:shadow-md"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            <span>WhatsApp Us</span>
          </a>
        </div>

        {/* Trust indicators */}
        <div className="pt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto border-t border-slate-200">
          {[
            { value: "Free", label: "Site Inspection" },
            { value: "100%", label: "Satisfaction Guarantee" },
            { value: "Expert", label: "Local Technicians" },
            { value: "Premium", label: "Quality Equipment" },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-3xl font-bold mb-1 text-slate-900 font-heading">
                {value}
              </p>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
