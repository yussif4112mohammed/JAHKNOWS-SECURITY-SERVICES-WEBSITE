"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Shield, CheckCircle, Loader2 } from "lucide-react";
import { SERVICES } from "@/lib/constants";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  company: z.string().optional(),
  phone: z.string().min(10, "Valid phone number is required"),
  email: z.string().email("Valid email is required"),
  service: z.string().min(1, "Please select a service"),
  location: z.string().min(2, "Location is required"),
  date: z.string().optional(),
  budget: z.string().optional(),
  message: z.string().min(10, "Please provide some details about your needs"),
});

type FormData = z.infer<typeof schema>;

export default function QuotePage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      // Send to FormSubmit
      await fetch("https://formsubmit.co/ajax/info@jahsecuritygh.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...data,
          _subject: `New Quote Request from ${data.name}`,
        }),
      });
      setIsSuccess(true);
      reset();
    } catch (error) {
      console.error("Failed to submit form", error);
      alert("Something went wrong. Please try calling us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      className="relative pt-36 pb-20 min-h-screen bg-slate-50"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 bg-brand shadow-sm"
          >
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1
            className="text-4xl sm:text-5xl font-bold mb-4 font-heading text-slate-900"
          >
            Request a Free Quote
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Tell us about your security needs and we'll provide a customized solution and estimate.
          </p>
        </div>

        <div className="card-base p-6 sm:p-10 shadow-md">
          {isSuccess ? (
            <div className="text-center py-12 animate-fade-in">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-6" />
              <h2 className="text-2xl font-bold mb-4 text-slate-900 font-heading">Request Received!</h2>
              <p className="text-slate-600 mb-8 max-w-md mx-auto">
                Thank you for reaching out. Our team will review your requirements and contact you shortly to arrange a free site inspection.
              </p>
              <button onClick={() => setIsSuccess(false)} className="btn-outline">
                Submit Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="form-label" htmlFor="name">Full Name *</label>
                  <input
                    id="name"
                    {...register("name")}
                    className="form-input"
                    placeholder="Kwame Mensah"
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="form-label" htmlFor="company">Company (Optional)</label>
                  <input
                    id="company"
                    {...register("company")}
                    className="form-input"
                    placeholder="Asante Trading Co."
                  />
                </div>
                <div>
                  <label className="form-label" htmlFor="email">Email Address *</label>
                  <input
                    id="email"
                    type="email"
                    {...register("email")}
                    className="form-input"
                    placeholder="kwame@example.com"
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
                </div>
                <div>
                  <label className="form-label" htmlFor="phone">Phone Number *</label>
                  <input
                    id="phone"
                    {...register("phone")}
                    className="form-input"
                    placeholder="055 123 4567"
                  />
                  {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="form-label" htmlFor="service">Primary Service Required *</label>
                  <select
                    id="service"
                    {...register("service")}
                    className="form-input"
                    style={{ appearance: "none" }}
                  >
                    <option value="">Select a service...</option>
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.id}>{s.title}</option>
                    ))}
                  </select>
                  {errors.service && <p className="text-red-500 text-sm mt-1">{errors.service.message}</p>}
                </div>
                <div>
                  <label className="form-label" htmlFor="location">Project Location *</label>
                  <input
                    id="location"
                    {...register("location")}
                    className="form-input"
                    placeholder="e.g. East Legon, Accra"
                  />
                  {errors.location && <p className="text-red-500 text-sm mt-1">{errors.location.message}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="form-label" htmlFor="budget">Estimated Budget (Optional)</label>
                  <select id="budget" {...register("budget")} className="form-input">
                    <option value="">Select range...</option>
                    <option value="under-5k">Under GH₵ 5,000</option>
                    <option value="5k-15k">GH₵ 5,000 - 15,000</option>
                    <option value="15k-50k">GH₵ 15,000 - 50,000</option>
                    <option value="over-50k">Over GH₵ 50,000</option>
                  </select>
                </div>
                <div>
                  <label className="form-label" htmlFor="date">Preferred Installation Timeline</label>
                  <select id="date" {...register("date")} className="form-input">
                    <option value="">Select timeline...</option>
                    <option value="asap">As soon as possible</option>
                    <option value="1-month">Within 1 month</option>
                    <option value="3-months">1-3 months</option>
                    <option value="planning">Just planning</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="form-label" htmlFor="message">Project Details *</label>
                <textarea
                  id="message"
                  {...register("message")}
                  rows={4}
                  className="form-input resize-none"
                  placeholder="Please describe your property and security needs..."
                />
                {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full py-4 text-base flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Submitting Request...
                  </>
                ) : (
                  "Request My Quote"
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
