"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle, ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import type { ContactFormData } from "@/types";

const schema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  serviceType: z.string().min(1, "Please select a service"),
  budget: z.string().min(1, "Please select a budget range"),
  message: z.string().min(10, "Please tell us a bit more about your project"),
});

const serviceOptions = [
  "Custom Closets",
  "Kitchen Cabinets",
  "Wardrobes",
  "Office Storage",
  "TV Units / Media Wall",
  "Furniture Consultation",
  "Multiple / Other",
];

const budgetOptions = [
  "Under $2,000",
  "$2,000 – $5,000",
  "$5,000 – $10,000",
  "$10,000+",
  "Not sure yet",
];

export function GetStartedClient() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500));
    console.log("Form submitted:", data);
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <div className="bg-brand-cream pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto"
          >
            <span className="font-body text-xs font-semibold tracking-[0.18em] uppercase text-accent-clay">
              Free Consultation
            </span>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-brand-espresso mt-3 mb-4 leading-tight">
              Let&apos;s Start Your Project
            </h1>
            <p className="font-body text-brand-espresso/60 text-lg leading-relaxed">
              Fill in the form below and one of our designers will be in touch within 24 hours to schedule your free in-home consultation.
            </p>
          </motion.div>
        </div>
      </div>

      <Section background="white" spacing="md">
        <div className="max-w-2xl mx-auto">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16"
            >
              <div className="h-20 w-20 rounded-full bg-accent-sage/20 flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-10 w-10 text-accent-sage" />
              </div>
              <h2 className="font-display text-3xl font-bold text-brand-espresso mb-3">
                You&apos;re on your way!
              </h2>
              <p className="font-body text-brand-espresso/60 text-lg mb-8 leading-relaxed">
                Thanks for reaching out. We&apos;ll review your project details and contact you within 24 hours to schedule your free consultation.
              </p>
              <Button variant="outline" onClick={() => setSubmitted(false)}>
                Submit Another Enquiry
              </Button>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-brand-cream rounded-3xl p-8 md:p-10"
            >
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {/* Name */}
                <div>
                  <label className="font-body text-sm font-semibold text-brand-espresso mb-1.5 block">
                    Full Name *
                  </label>
                  <input
                    {...register("name")}
                    placeholder="Sarah Mitchell"
                    className="w-full h-12 px-4 rounded-xl border-2 border-brand-sand bg-white font-body text-brand-espresso placeholder:text-brand-espresso/30 focus:outline-none focus:border-accent-clay transition-colors text-sm"
                  />
                  {errors.name && <p className="font-body text-xs text-accent-rust mt-1">{errors.name.message}</p>}
                </div>

                {/* Email + Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-body text-sm font-semibold text-brand-espresso mb-1.5 block">
                      Email Address *
                    </label>
                    <input
                      {...register("email")}
                      type="email"
                      placeholder="you@example.com"
                      className="w-full h-12 px-4 rounded-xl border-2 border-brand-sand bg-white font-body text-brand-espresso placeholder:text-brand-espresso/30 focus:outline-none focus:border-accent-clay transition-colors text-sm"
                    />
                    {errors.email && <p className="font-body text-xs text-accent-rust mt-1">{errors.email.message}</p>}
                  </div>
                  <div>
                    <label className="font-body text-sm font-semibold text-brand-espresso mb-1.5 block">
                      Phone Number *
                    </label>
                    <input
                      {...register("phone")}
                      type="tel"
                      placeholder="+251 911 000 000"
                      className="w-full h-12 px-4 rounded-xl border-2 border-brand-sand bg-white font-body text-brand-espresso placeholder:text-brand-espresso/30 focus:outline-none focus:border-accent-clay transition-colors text-sm"
                    />
                    {errors.phone && <p className="font-body text-xs text-accent-rust mt-1">{errors.phone.message}</p>}
                  </div>
                </div>

                {/* Service Type */}
                <div>
                  <label className="font-body text-sm font-semibold text-brand-espresso mb-1.5 block">
                    Service Type *
                  </label>
                  <select
                    {...register("serviceType")}
                    className="w-full h-12 px-4 rounded-xl border-2 border-brand-sand bg-white font-body text-brand-espresso focus:outline-none focus:border-accent-clay transition-colors text-sm"
                  >
                    <option value="">Select a service…</option>
                    {serviceOptions.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                  {errors.serviceType && <p className="font-body text-xs text-accent-rust mt-1">{errors.serviceType.message}</p>}
                </div>

                {/* Budget */}
                <div>
                  <label className="font-body text-sm font-semibold text-brand-espresso mb-1.5 block">
                    Approximate Budget *
                  </label>
                  <select
                    {...register("budget")}
                    className="w-full h-12 px-4 rounded-xl border-2 border-brand-sand bg-white font-body text-brand-espresso focus:outline-none focus:border-accent-clay transition-colors text-sm"
                  >
                    <option value="">Select a range…</option>
                    {budgetOptions.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                  {errors.budget && <p className="font-body text-xs text-accent-rust mt-1">{errors.budget.message}</p>}
                </div>

                {/* Message */}
                <div>
                  <label className="font-body text-sm font-semibold text-brand-espresso mb-1.5 block">
                    Tell Us About Your Project *
                  </label>
                  <textarea
                    {...register("message")}
                    rows={4}
                    placeholder="Describe your space, what you're looking for, any specific requirements or challenges…"
                    className="w-full px-4 py-3 rounded-xl border-2 border-brand-sand bg-white font-body text-brand-espresso placeholder:text-brand-espresso/30 focus:outline-none focus:border-accent-clay transition-colors text-sm resize-none"
                  />
                  {errors.message && <p className="font-body text-xs text-accent-rust mt-1">{errors.message.message}</p>}
                </div>

                <Button
                  type="submit"
                  variant="clay"
                  size="lg"
                  loading={loading}
                  className="w-full gap-2 group"
                >
                  Send Enquiry
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>

                <p className="font-body text-xs text-center text-brand-espresso/40">
                  We typically respond within 4 hours during business hours. Free consultation with no obligation.
                </p>
              </form>
            </motion.div>
          )}
        </div>
      </Section>
    </>
  );
}
