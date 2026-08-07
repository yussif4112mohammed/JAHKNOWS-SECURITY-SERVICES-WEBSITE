"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award, ShieldCheck, BadgeDollarSign, Clock, MapPin, Headphones,
  Home, GraduationCap, Hospital, Hotel, Church, Landmark,
  ShoppingBag, Factory, Building2, Briefcase, ThumbsUp, Settings,
  Warehouse, HardHat
} from "lucide-react";
import { WHY_CHOOSE_US, INDUSTRIES } from "@/lib/constants";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/shared/FadeIn";

const ADVANTAGE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Award, ShieldCheck, BadgeDollarSign, Clock, MapPin, Headphones, ThumbsUp, Settings
};

const INDUSTRY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Home, GraduationCap, Hospital, Hotel, Church, Landmark, ShoppingBag, Factory, Building2, Briefcase, Warehouse, HardHat
};

export function ExpertiseSection() {
  const [activeTab, setActiveTab] = useState<"advantage" | "industries">("advantage");

  return (
    <section className="section-py bg-slate-50 relative overflow-hidden" aria-labelledby="expertise-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <FadeIn>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 id="expertise-heading" className="text-4xl lg:text-5xl font-bold mb-6 text-slate-900 font-heading leading-[1.15]">
              Built on Trust, <br/>
              <span className="text-brand">Delivered with Precision.</span>
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Whether you are securing a private home or a sprawling industrial complex, our expertise and premium equipment guarantee peace of mind.
            </p>
          </div>
        </FadeIn>

        {/* Tab Controls */}
        <FadeIn delay={0.2}>
          <div className="flex justify-center mb-12">
            <div className="inline-flex bg-white p-1.5 rounded-full border border-slate-200 shadow-sm relative">
              <button
                onClick={() => setActiveTab("advantage")}
                className={`relative px-6 py-2.5 text-sm font-bold rounded-full transition-colors z-10 ${
                  activeTab === "advantage" ? "text-white" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {activeTab === "advantage" && (
                  <motion.div
                    layoutId="active-tab"
                    className="absolute inset-0 bg-primary rounded-full -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                The JAH Advantage
              </button>
              
              <button
                onClick={() => setActiveTab("industries")}
                className={`relative px-6 py-2.5 text-sm font-bold rounded-full transition-colors z-10 ${
                  activeTab === "industries" ? "text-white" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {activeTab === "industries" && (
                  <motion.div
                    layoutId="active-tab"
                    className="absolute inset-0 bg-primary rounded-full -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                Industries We Serve
              </button>
            </div>
          </div>
        </FadeIn>

        {/* Tab Content */}
        <div className="relative min-h-[500px]">
          <AnimatePresence mode="wait">
            {activeTab === "advantage" && (
              <motion.div
                key="advantage"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="grid lg:grid-cols-2 gap-12 items-center"
              >
                <StaggerContainer className="grid sm:grid-cols-2 gap-6">
                  {WHY_CHOOSE_US.map(({ icon, title, description }) => {
                    const Icon = ADVANTAGE_ICONS[icon] || Award;
                    return (
                      <StaggerItem key={title}>
                        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:border-accent transition-colors h-full">
                          <Icon className="w-8 h-8 text-accent mb-4" />
                          <h3 className="font-bold text-slate-900 mb-2 font-heading">{title}</h3>
                          <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
                        </div>
                      </StaggerItem>
                    );
                  })}
                </StaggerContainer>
                
                <div className="relative rounded-2xl overflow-hidden shadow-lg border border-slate-200" style={{ aspectRatio: '1/1' }}>
                  <Image 
                    src="/images/enterprise_security.jpg" 
                    alt="Enterprise Security Diagram" 
                    fill 
                    className="object-cover"
                  />
                </div>
              </motion.div>
            )}

            {activeTab === "industries" && (
              <motion.div
                key="industries"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="grid lg:grid-cols-2 gap-12 items-center"
              >
                <div className="relative rounded-2xl overflow-hidden shadow-lg border border-slate-200 order-2 lg:order-1" style={{ aspectRatio: '1/1' }}>
                  <Image 
                    src="/images/corporate_it.jpg" 
                    alt="Corporate IT Solutions" 
                    fill 
                    className="object-cover"
                  />
                </div>

                <StaggerContainer className="grid sm:grid-cols-2 gap-4 order-1 lg:order-2">
                  {INDUSTRIES.map(({ icon, title, description }) => {
                    const Icon = INDUSTRY_ICONS[icon] || Building2;
                    return (
                      <StaggerItem key={title}>
                        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm h-full group hover:border-accent transition-colors flex flex-col items-start gap-3">
                          <div className="p-3 bg-slate-50 rounded-xl group-hover:bg-accent/10 transition-colors">
                            <Icon className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-bold text-slate-900 font-heading mb-1">{title}</h3>
                            <p className="text-xs text-slate-500 font-medium">
                              {description}
                            </p>
                          </div>
                        </div>
                      </StaggerItem>
                    );
                  })}
                </StaggerContainer>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
