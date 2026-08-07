import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import { COMPANY } from "@/lib/constants";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with JAH Security Solutions. Request a free site inspection, ask about our services, or get technical support. Based in Accra, Ghana.",
};

export default function ContactPage() {
  return (
    <>
      <section
        className="relative pt-36 pb-20 bg-slate-50 border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="section-label">Get In Touch</span>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mt-4 mb-6 leading-tight text-slate-900 font-heading"
            >
              Contact{" "}
              <span className="text-brand">Us</span>
            </h1>
            <p className="text-xl leading-relaxed text-slate-600">
              We're here to help. Reach out for a free consultation, technical support, or to learn more about our security solutions.
            </p>
          </div>
        </div>
      </section>

      <section className="section-py bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold mb-8 text-slate-900 font-heading">
                Contact Information
              </h2>
              
              <div className="space-y-8">
                {/* Ghana Phones */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 bg-blue-50 text-brand">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1 text-slate-900">Ghana Support & Sales</h3>
                    {COMPANY.phones.ghana.map((phone) => (
                      <a key={phone} href={`tel:${phone}`} className="block mb-1 text-brand hover:text-blue-800 transition-colors font-medium">
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>

                {/* USA Phones */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 bg-blue-50 text-brand">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1 text-slate-900">USA Contacts</h3>
                    {COMPANY.phones.usa.map((phone) => (
                      <a key={phone} href={`tel:${phone.replace(/\D/g, '')}`} className="block mb-1 text-brand hover:text-blue-800 transition-colors font-medium">
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 bg-blue-50 text-brand">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1 text-slate-900">Email Address</h3>
                    <a href={`mailto:${COMPANY.email}`} className="text-brand hover:text-blue-800 transition-colors font-medium">
                      {COMPANY.email}
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 bg-blue-50 text-brand">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1 text-slate-900">Office Address</h3>
                    <address className="not-italic text-slate-600 font-medium">
                      {COMPANY.address.street}<br />
                      {COMPANY.address.area}, {COMPANY.address.city}<br />
                      {COMPANY.address.country}
                    </address>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 bg-blue-50 text-brand">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1 text-slate-900">Business Hours</h3>
                    <p className="text-slate-600 font-medium">{COMPANY.hours}</p>
                    <p className="text-sm mt-1 text-brand font-semibold">24/7 Emergency Support Available</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map / Quick Contact */}
            <div>
              <div className="bg-slate-50 p-8 rounded-xl text-center mb-8 border border-slate-200 shadow-sm">
                <h3 className="text-xl font-bold mb-4 font-heading text-slate-900">Fastest Way to Reach Us</h3>
                <p className="mb-6 text-slate-600 font-medium">Send us a message on WhatsApp for immediate assistance or to schedule a free site inspection.</p>
                <a
                  href={COMPANY.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full justify-center shadow-sm hover:shadow-md"
                >
                  <MessageCircle className="w-5 h-5" />
                  Chat on WhatsApp
                </a>
              </div>

              {/* Map Placeholder */}
              <div className="rounded-xl overflow-hidden h-[300px] border border-slate-200 shadow-sm relative bg-slate-100 flex items-center justify-center">
                 <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15882.2619028889!2d-0.2798150499999999!3d5.614818!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf99a16f2b45a9%3A0x6b8b0e8c1b3f9b8a!2sSowutuom%2C%20Accra%2C%20Ghana!5e0!3m2!1sen!2sus!4v1699999999999!5m2!1sen!2sus" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen={true} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="JAH Security Solutions Office Location"
                  />
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
