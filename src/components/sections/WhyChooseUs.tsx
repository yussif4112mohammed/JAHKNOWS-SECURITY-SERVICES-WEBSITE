import {
  Award, ShieldCheck, BadgeDollarSign, Clock, MapPin,
  Headphones, ThumbsUp, Settings,
} from "lucide-react";
import { WHY_CHOOSE_US } from "@/lib/constants";
import Link from "next/link";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>> = {
  Award, ShieldCheck, BadgeDollarSign, Clock, MapPin, Headphones, ThumbsUp, Settings,
};

export function WhyChooseUs() {
  return (
    <section
      className="py-24 bg-slate-50 relative overflow-hidden"
      aria-labelledby="why-us-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 id="why-us-heading" className="sr-only">
          Why Choose JAH Security Solutions
        </h2>

        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left Column - Sticky Editorial Content */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 mb-12 lg:mb-0">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-6 tracking-widest uppercase bg-blue-100 text-brand">
              <Award className="w-3.5 h-3.5" aria-hidden="true" />
              The JAH Advantage
            </div>
            
            <h3 className="text-4xl lg:text-5xl font-bold mb-6 text-slate-900 font-heading leading-[1.15]">
              Built on Trust, <br/>
              <span className="text-brand">Delivered with Precision.</span>
            </h3>
            
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              Every security company claims to be the best. Here is what actually sets us apart — our commitment to quality equipment, our meticulous installation process, and our local Ghanaian expertise.
            </p>

            <Link href="/about" className="btn-outline">
              Learn More About Us
            </Link>
          </div>

          {/* Right Column - Feature Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {WHY_CHOOSE_US.map((item, i) => {
              const Icon = ICON_MAP[item.icon] || ShieldCheck;
              return (
                <div key={item.title} className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 hover:shadow-md hover:border-blue-100 transition-all duration-300 group" aria-label={item.title}>
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center mb-5 bg-blue-50 text-brand transition-colors group-hover:bg-brand group-hover:text-white"
                    aria-hidden="true"
                  >
                    <Icon className="w-6 h-6" aria-hidden />
                  </div>

                  <h4 className="text-lg font-semibold mb-3 text-slate-900 font-heading">
                    {item.title}
                  </h4>
                  <p className="text-slate-600 leading-relaxed text-sm">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
