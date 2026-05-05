"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Shield, CreditCard, CheckCircle, Lock } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";

const schema = z.object({
  invoiceNumber: z.string().min(4, "Enter your invoice number"),
  name: z.string().min(2, "Enter the name on your account"),
  email: z.string().email("Enter a valid email"),
  amount: z.string().min(1, "Enter the payment amount"),
  paymentType: z.enum(["deposit", "balance", "full"]),
  notes: z.string().optional(),
});

type PayFormData = z.infer<typeof schema>;

const paymentTypes = [
  { value: "deposit", label: "30% Deposit", desc: "To confirm your project" },
  { value: "balance", label: "70% Balance", desc: "Upon project completion" },
  { value: "full", label: "Full Payment", desc: "Pay the total amount" },
];

export function PayClient() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<PayFormData>({
    resolver: zodResolver(schema),
    defaultValues: { paymentType: "deposit" },
  });

  const selectedType = watch("paymentType");

  const onSubmit = async (data: PayFormData) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1800));
    console.log("Payment submitted:", data);
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <div className="bg-brand-espresso pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-xl mx-auto"
          >
            <div className="h-14 w-14 rounded-2xl bg-accent-clay/20 flex items-center justify-center mx-auto mb-5">
              <CreditCard className="h-7 w-7 text-accent-clay" />
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-brand-cream mb-4 leading-tight">
              Secure Payment
            </h1>
            <p className="font-body text-brand-cream/60 leading-relaxed">
              Reference your invoice number and complete your payment securely below.
            </p>
          </motion.div>
        </div>
      </div>

      <Section background="cream" spacing="lg">
        <div className="max-w-xl mx-auto">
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
                Payment Received
              </h2>
              <p className="font-body text-brand-espresso/60 text-lg mb-2 leading-relaxed">
                Thank you. A confirmation email has been sent to your inbox.
              </p>
              <p className="font-body text-sm text-brand-espresso/40">
                Our team will be in touch shortly with your updated project status.
              </p>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Trust badges */}
              <div className="flex items-center justify-center gap-6 mb-8">
                {[
                  { icon: Shield, label: "Secure & Encrypted" },
                  { icon: Lock, label: "SSL Protected" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-2 font-body text-xs text-brand-espresso/50">
                    <Icon className="h-4 w-4 text-accent-sage" />
                    {label}
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-3xl p-8 shadow-warm-sm">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  {/* Invoice Number */}
                  <div>
                    <label className="font-body text-sm font-semibold text-brand-espresso mb-1.5 block">
                      Invoice Number *
                    </label>
                    <input
                      {...register("invoiceNumber")}
                      placeholder="DS-2025-0001"
                      className="w-full h-12 px-4 rounded-xl border-2 border-brand-sand bg-brand-cream font-body text-brand-espresso placeholder:text-brand-espresso/30 focus:outline-none focus:border-accent-clay transition-colors text-sm font-mono"
                    />
                    {errors.invoiceNumber && (
                      <p className="font-body text-xs text-accent-rust mt-1">{errors.invoiceNumber.message}</p>
                    )}
                  </div>

                  {/* Payment Type */}
                  <div>
                    <label className="font-body text-sm font-semibold text-brand-espresso mb-3 block">
                      Payment Type *
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {paymentTypes.map((type) => (
                        <label
                          key={type.value}
                          className={`relative flex flex-col items-center text-center p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                            selectedType === type.value
                              ? "border-accent-clay bg-accent-clay/5"
                              : "border-brand-sand hover:border-brand-oak bg-brand-cream"
                          }`}
                        >
                          <input
                            type="radio"
                            value={type.value}
                            {...register("paymentType")}
                            className="sr-only"
                          />
                          <span className="font-body text-sm font-semibold text-brand-espresso">{type.label}</span>
                          <span className="font-body text-xs text-brand-espresso/50 mt-0.5">{type.desc}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Name + Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="font-body text-sm font-semibold text-brand-espresso mb-1.5 block">
                        Account Name *
                      </label>
                      <input
                        {...register("name")}
                        placeholder="Sarah Mitchell"
                        className="w-full h-12 px-4 rounded-xl border-2 border-brand-sand bg-brand-cream font-body text-brand-espresso placeholder:text-brand-espresso/30 focus:outline-none focus:border-accent-clay transition-colors text-sm"
                      />
                      {errors.name && (
                        <p className="font-body text-xs text-accent-rust mt-1">{errors.name.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="font-body text-sm font-semibold text-brand-espresso mb-1.5 block">
                        Email Address *
                      </label>
                      <input
                        {...register("email")}
                        type="email"
                        placeholder="you@example.com"
                        className="w-full h-12 px-4 rounded-xl border-2 border-brand-sand bg-brand-cream font-body text-brand-espresso placeholder:text-brand-espresso/30 focus:outline-none focus:border-accent-clay transition-colors text-sm"
                      />
                      {errors.email && (
                        <p className="font-body text-xs text-accent-rust mt-1">{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Amount */}
                  <div>
                    <label className="font-body text-sm font-semibold text-brand-espresso mb-1.5 block">
                      Amount (USD) *
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 font-body text-brand-espresso/40 font-semibold">
                        $
                      </span>
                      <input
                        {...register("amount")}
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="0.00"
                        className="w-full h-12 pl-8 pr-4 rounded-xl border-2 border-brand-sand bg-brand-cream font-body text-brand-espresso placeholder:text-brand-espresso/30 focus:outline-none focus:border-accent-clay transition-colors text-sm"
                      />
                    </div>
                    {errors.amount && (
                      <p className="font-body text-xs text-accent-rust mt-1">{errors.amount.message}</p>
                    )}
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="font-body text-sm font-semibold text-brand-espresso mb-1.5 block">
                      Notes (Optional)
                    </label>
                    <textarea
                      {...register("notes")}
                      rows={3}
                      placeholder="Any reference or additional information…"
                      className="w-full px-4 py-3 rounded-xl border-2 border-brand-sand bg-brand-cream font-body text-brand-espresso placeholder:text-brand-espresso/30 focus:outline-none focus:border-accent-clay transition-colors text-sm resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="clay"
                    size="lg"
                    loading={loading}
                    className="w-full gap-2"
                  >
                    <Lock className="h-4 w-4" />
                    Submit Payment
                  </Button>

                  <p className="font-body text-xs text-center text-brand-espresso/35 leading-relaxed">
                    This form is a payment request submission. Our team will contact you with payment processing instructions. We accept bank transfer and major credit cards.
                  </p>
                </form>
              </div>
            </motion.div>
          )}
        </div>
      </Section>
    </>
  );
}
