import Link from "next/link";
import Image from "next/image";
import {
  Shield,
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
} from "lucide-react";
import { COMPANY, NAV_LINKS, SERVICES } from "@/lib/constants";

const Facebook = (props: any) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>;
const Twitter = (props: any) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>;
const Instagram = (props: any) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>;
const Linkedin = (props: any) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>;
const Youtube = (props: any) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>;

export function Footer() {
  const currentYear = new Date().getFullYear();
  const topServices = SERVICES.slice(0, 8);

  return (
    <footer
      className="bg-primary border-t border-border text-slate-300"
      role="contentinfo"
    >
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-5 group w-fit">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 shadow-sm bg-accent"
              >
                <span className="font-heading font-black text-white text-xl tracking-tighter">JS</span>
              </div>
              <div>
                <p className="font-black text-xl tracking-tight leading-tight font-heading text-white uppercase">
                  JAH Security
                </p>
                <p className="text-xs text-accent tracking-[0.2em] font-bold uppercase mt-0.5">
                  Solutions
                </p>
              </div>
            </Link>
            <p className="text-sm mb-6 leading-relaxed text-slate-400">
              Professional security systems for homes, businesses, schools, hospitals, and
              institutions across Ghana. Securing What Matters Most.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {[
                { icon: Facebook, href: COMPANY.social.facebook, label: "Facebook" },
                { icon: Twitter, href: COMPANY.social.twitter, label: "Twitter" },
                { icon: Instagram, href: COMPANY.social.instagram, label: "Instagram" },
                { icon: Linkedin, href: COMPANY.social.linkedin, label: "LinkedIn" },
                { icon: Youtube, href: COMPANY.social.youtube, label: "YouTube" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center bg-primary-light hover:bg-accent text-slate-400 hover:text-white transition-colors border border-primary-light hover:border-accent shadow-sm"
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold mb-5 tracking-widest uppercase font-heading text-white">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-slate-400 hover:text-accent transition-colors flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-accent flex-shrink-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-bold mb-5 tracking-widest uppercase font-heading text-white">
              Our Services
            </h3>
            <ul className="space-y-3">
              {topServices.map((service) => (
                <li key={service.id}>
                  <Link href={`/services#${service.id}`} className="text-sm text-slate-400 hover:text-accent transition-colors flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-accent flex-shrink-0" />
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold mb-5 tracking-widest uppercase font-heading text-white">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li>
                <div className="flex gap-3 items-start">
                  <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <address className="not-italic text-sm leading-relaxed text-slate-400">
                    {COMPANY.address.street}
                    <br />
                    {COMPANY.address.area}, {COMPANY.address.city}
                    <br />
                    {COMPANY.address.country}
                  </address>
                </div>
              </li>
              <li>
                <div className="flex gap-3 items-start">
                  <Phone className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    {COMPANY.phones.ghana.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone}`}
                        className="block text-sm text-slate-400 hover:text-accent transition-colors"
                        aria-label={`Call ${phone}`}
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              </li>
              <li>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-accent flex-shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="text-sm text-slate-400 hover:text-accent transition-colors"
                    aria-label={`Email ${COMPANY.email}`}
                  >
                    {COMPANY.email}
                  </a>
                </div>
              </li>
              <li>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-accent flex-shrink-0" aria-hidden="true" />
                  <span className="text-sm text-slate-400">
                    {COMPANY.hours}
                  </span>
                </div>
              </li>
              <li className="pt-2">
                <a
                  href={COMPANY.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full justify-center text-sm py-2.5 shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  WhatsApp Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-16 pt-8 pb-8 px-8 rounded-2xl bg-primary-dark border border-primary-light">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="font-bold text-lg font-heading text-white">
                Stay Updated with Security Tips
              </p>
              <p className="text-sm mt-1 text-slate-400">
                Get the latest security advice and company updates.
              </p>
            </div>
            <form className="flex gap-2 w-full md:w-auto" action="https://formsubmit.co/jahsecurity4@gmail.com" method="POST">
              <input type="hidden" name="_subject" value="New Newsletter Subscription" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_next" value="http://localhost:3000/" />
              <input
                type="email"
                name="email"
                required
                placeholder="Enter your email"
                className="w-full md:w-64 py-3 px-4 rounded-lg bg-primary border border-primary-light text-slate-300 placeholder-slate-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent shadow-sm"
                aria-label="Email address for newsletter"
              />
              <button type="submit" className="btn-primary py-3 px-6 flex-shrink-0 shadow-sm hover:shadow-md">
                <span>Subscribe</span>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-light bg-primary-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500">
              © {currentYear} JAH Security Solutions. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-sm text-slate-500">
              <Link href="/privacy" className="hover:text-accent transition-colors">
                Privacy Policy
              </Link>
              <span>·</span>
              <Link href="/terms" className="hover:text-accent transition-colors">
                Terms of Service
              </Link>
              <span>·</span>
              <Link href="/sitemap.xml" className="hover:text-accent transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
