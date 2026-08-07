import type { Metadata } from "next";
import { WhyChooseUs as WhyChooseUsSection } from "@/components/sections/WhyChooseUs";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Why Choose Us",
  description:
    "Discover why JAH Security Solutions is the preferred choice for professional security installations in Ghana. Quality equipment, affordable pricing, and reliable support.",
};

export default function WhyChooseUsPage() {
  return (
    <>
      <section
        className="relative pt-36 pb-20 bg-slate-50 border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="section-label">The JAH Advantage</span>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mt-4 mb-6 leading-tight text-slate-900 font-heading"
            >
              Why Partner With{" "}
              <span className="text-brand">Us?</span>
            </h1>
            <p className="text-xl leading-relaxed text-slate-600">
              We don't just install equipment; we design complete security ecosystems backed by reliable support and industry expertise.
            </p>
          </div>
        </div>
      </section>

      <WhyChooseUsSection />
      
      {/* Process Section */}
      <section className="section-py bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2
              className="text-3xl sm:text-4xl font-bold mb-4 font-heading text-slate-900"
            >
              Our Process
            </h2>
            <p className="text-lg max-w-2xl mx-auto text-slate-600">
              A proven methodology to ensure your security system is installed flawlessly and performs reliably.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Free Assessment", desc: "We visit your site to understand your specific vulnerabilities and requirements." },
              { step: "02", title: "Custom Design", desc: "We design a tailored security solution that fits your budget and property layout." },
              { step: "03", title: "Professional Installation", desc: "Our certified technicians install the system cleanly with minimal disruption." },
              { step: "04", title: "Training & Support", desc: "We train you on using the system and provide ongoing technical support." },
            ].map((item) => (
              <div key={item.step} className="relative p-6 bg-slate-50 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div 
                  className="text-5xl font-black mb-4 text-brand opacity-20 font-heading"
                >
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900 font-heading">
                  {item.title}
                </h3>
                <p className="leading-relaxed text-slate-600 text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
