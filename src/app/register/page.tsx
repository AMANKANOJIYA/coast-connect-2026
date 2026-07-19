"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  User,
  Building2,
  BedDouble,
  IndianRupee,
  Check,
  Loader2,
  CircleCheck,
  ExternalLink,
  Clock,
  Camera,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion";
import { WORKSHOP } from "@/content/workshop";

type Category = "industry" | "student" | null;

const PRICING = {
  industry_stay: 4999,
  industry_no_stay: 2499,
  student: 499,
} as const;

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzoEUnW2sbnNSk3eDPXh73qV8xLvJZxv_9NpGhxb1sgs5hVpU7-eUqcq4UdxkdJoZey8Q/exec";

const PAYMENT_URL =
  "https://gmu.servergi.com:8071/SIMWEBGmu/Utilities/opendataform";

function PriceTag({ amount }: { amount: number }) {
  return (
    <span className="flex items-center gap-1 font-display text-3xl font-bold text-navy">
      <IndianRupee className="h-6 w-6" />
      {amount.toLocaleString("en-IN")}
    </span>
  );
}

export default function RegisterPage() {
  const [category, setCategory] = useState<Category>(null);
  const [needsStay, setNeedsStay] = useState<boolean | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    designation: "",
  });

  const price =
    category === "student"
      ? PRICING.student
      : category === "industry"
        ? needsStay
          ? PRICING.industry_stay
          : needsStay === false
            ? PRICING.industry_no_stay
            : null
        : null;

  const priceReady =
    category === "student" || (category === "industry" && needsStay !== null);

  const formComplete = form.name.trim() && form.email.trim() && priceReady;

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  if (submitted) {
    return (
      <section className="bg-bg py-20 sm:py-28">
        <div className="mx-auto max-w-xl px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-amber-50 ring-4 ring-amber-100">
              <Clock className="h-10 w-10 text-amber-600" />
            </div>
            <h1 className="mt-6 font-display text-3xl font-bold text-navy">
              Almost There!
            </h1>
            <p className="mt-3 text-base text-fg-secondary">
              Thank you,{" "}
              <span className="font-semibold text-navy">{form.name}</span>. Your
              registration has been recorded. Please complete the payment to
              confirm your spot.
            </p>

            <div className="mt-8 rounded-2xl border-2 border-navy/10 bg-white p-6 text-left">
              <h2 className="font-display text-lg font-bold text-navy">
                Your Details
              </h2>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-fg-secondary">Name</span>
                  <span className="font-medium text-navy">{form.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-fg-secondary">Email</span>
                  <span className="font-medium text-navy">{form.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-fg-secondary">Category</span>
                  <span className="font-medium text-navy">
                    {category === "industry"
                      ? "Industry Professional"
                      : "Student"}
                  </span>
                </div>
                {category === "industry" && (
                  <div className="flex justify-between">
                    <span className="text-fg-secondary">Accommodation</span>
                    <span className="font-medium text-navy">
                      {needsStay ? "With Stay" : "Without Stay"}
                    </span>
                  </div>
                )}
                <div className="my-3 h-px bg-border" />
                <div className="flex items-center justify-between">
                  <span className="text-base font-semibold text-navy">
                    Amount
                  </span>
                  {price !== null && <PriceTag amount={price} />}
                </div>
                <p className="text-xs text-fg-muted text-right">
                  Inclusive of GST
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border-2 border-amber-200 bg-amber-50 p-6 text-left">
              <h2 className="font-display text-lg font-bold text-navy">
                Complete Your Payment
              </h2>
              <div className="mt-4 space-y-4">
                <div className="flex gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-white text-sm font-bold">
                    1
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-navy">
                      Make the payment
                    </p>
                    <p className="text-sm text-fg-secondary">
                      The payment page should have opened in a new tab. If not,
                      click the button below.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-white text-sm font-bold">
                    2
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-navy flex items-center gap-1.5">
                      <Camera className="h-4 w-4" />
                      Take a screenshot of the payment confirmation
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-white text-sm font-bold">
                    3
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-navy flex items-center gap-1.5">
                      <Mail className="h-4 w-4" />
                      Email the screenshot
                    </p>
                    <p className="text-sm text-fg-secondary">
                      Send it to{" "}
                      <a
                        href={`mailto:chandrakant.upadhyay@gmu.edu.in?subject=Payment Confirmation — Coast Connect 2026 — ${form.name}`}
                        className="text-navy font-medium underline underline-offset-2"
                      >
                        chandrakant.upadhyay@gmu.edu.in
                      </a>{" "}
                      with your name and registration details.
                    </p>
                  </div>
                </div>
              </div>

              <a
                href={PAYMENT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy/90"
              >
                Open Payment Page
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-6 rounded-xl bg-navy/5 px-5 py-4 text-sm text-fg-secondary">
              <p>
                <span className="font-semibold text-navy">
                  Registration is pending
                </span>{" "}
                — you will receive a confirmation email within 24 hours once your
                payment is verified.
              </p>
            </div>

            <Link
              href="/"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-navy hover:text-navy/70 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to home
            </Link>
          </FadeIn>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-bg py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-fg-muted hover:text-navy transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>

          <p className="eyebrow text-gold">Registration</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
            Register for the Workshop
          </h1>
          <p className="mt-2 text-base text-fg-secondary">
            {WORKSHOP.date} &middot; {WORKSHOP.venueShort}
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="mt-10 space-y-8">
            {/* Personal Details */}
            <div className="rounded-2xl border border-border bg-white p-6 sm:p-8">
              <h2 className="font-display text-lg font-bold text-navy">
                Personal Details
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-fg-secondary mb-1.5">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full rounded-lg border border-border bg-bg px-4 py-2.5 text-sm text-fg placeholder:text-fg-muted/50 focus:border-navy focus:ring-2 focus:ring-navy/10 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-fg-secondary mb-1.5">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-border bg-bg px-4 py-2.5 text-sm text-fg placeholder:text-fg-muted/50 focus:border-navy focus:ring-2 focus:ring-navy/10 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-fg-secondary mb-1.5">
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full rounded-lg border border-border bg-bg px-4 py-2.5 text-sm text-fg placeholder:text-fg-muted/50 focus:border-navy focus:ring-2 focus:ring-navy/10 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-fg-secondary mb-1.5">
                    Organization / Institution
                  </label>
                  <input
                    type="text"
                    name="organization"
                    value={form.organization}
                    onChange={handleChange}
                    placeholder="Company or University"
                    className="w-full rounded-lg border border-border bg-bg px-4 py-2.5 text-sm text-fg placeholder:text-fg-muted/50 focus:border-navy focus:ring-2 focus:ring-navy/10 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-fg-secondary mb-1.5">
                    Designation / Course
                  </label>
                  <input
                    type="text"
                    name="designation"
                    value={form.designation}
                    onChange={handleChange}
                    placeholder="e.g. Manager, MBA Student"
                    className="w-full rounded-lg border border-border bg-bg px-4 py-2.5 text-sm text-fg placeholder:text-fg-muted/50 focus:border-navy focus:ring-2 focus:ring-navy/10 focus:outline-none transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Category Selection */}
            <div className="rounded-2xl border border-border bg-white p-6 sm:p-8">
              <h2 className="font-display text-lg font-bold text-navy">
                Registration Category <span className="text-red-500">*</span>
              </h2>
              <p className="mt-1 text-sm text-fg-muted">
                Select the category that applies to you
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {/* Industry */}
                <button
                  type="button"
                  onClick={() => {
                    setCategory("industry");
                    setNeedsStay(null);
                  }}
                  className={`group relative flex flex-col items-center gap-3 rounded-xl border-2 p-6 text-center transition-all cursor-pointer ${
                    category === "industry"
                      ? "border-navy bg-navy/[0.03] shadow-md"
                      : "border-border hover:border-navy/30 hover:bg-navy/[0.01]"
                  }`}
                >
                  {category === "industry" && (
                    <div className="absolute top-3 right-3 flex h-5 w-5 items-center justify-center rounded-full bg-navy">
                      <Check className="h-3 w-3 text-white" />
                    </div>
                  )}
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-xl transition-colors ${
                      category === "industry"
                        ? "bg-navy text-white"
                        : "bg-navy/5 text-navy"
                    }`}
                  >
                    <Building2 className="h-7 w-7" />
                  </div>
                  <div>
                    <p className="text-base font-semibold text-navy">
                      Industry Professional
                    </p>
                    <p className="mt-1 text-sm text-fg-muted">
                      Corporate, Government, or Organization delegate
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium text-fg-secondary">
                      Starting from{" "}
                      <span className="text-navy font-bold">
                        ₹{PRICING.industry_no_stay.toLocaleString("en-IN")}
                      </span>
                    </p>
                    <p className="text-xs text-fg-muted">Inclusive of GST</p>
                  </div>
                </button>

                {/* Student */}
                <button
                  type="button"
                  onClick={() => {
                    setCategory("student");
                    setNeedsStay(null);
                  }}
                  className={`group relative flex flex-col items-center gap-3 rounded-xl border-2 p-6 text-center transition-all cursor-pointer ${
                    category === "student"
                      ? "border-navy bg-navy/[0.03] shadow-md"
                      : "border-border hover:border-navy/30 hover:bg-navy/[0.01]"
                  }`}
                >
                  {category === "student" && (
                    <div className="absolute top-3 right-3 flex h-5 w-5 items-center justify-center rounded-full bg-navy">
                      <Check className="h-3 w-3 text-white" />
                    </div>
                  )}
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-xl transition-colors ${
                      category === "student"
                        ? "bg-navy text-white"
                        : "bg-navy/5 text-navy"
                    }`}
                  >
                    <User className="h-7 w-7" />
                  </div>
                  <div>
                    <p className="text-base font-semibold text-navy">Student</p>
                    <p className="mt-1 text-sm text-fg-muted">
                      Full-time students with valid ID
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium text-fg-secondary">
                      <span className="text-navy font-bold">
                        ₹{PRICING.student.toLocaleString("en-IN")}
                      </span>
                    </p>
                    <p className="text-xs text-fg-muted">Inclusive of GST</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Accommodation — only for industry */}
            {category === "industry" && (
              <div className="rounded-2xl border border-border bg-white p-6 sm:p-8">
                <h2 className="font-display text-lg font-bold text-navy">
                  Accommodation <span className="text-red-500">*</span>
                </h2>
                <p className="mt-1 text-sm text-fg-muted">
                  Do you require stay arrangements during the workshop?
                </p>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {/* With Stay */}
                  <button
                    type="button"
                    onClick={() => setNeedsStay(true)}
                    className={`group relative flex flex-col items-center gap-3 rounded-xl border-2 p-6 text-center transition-all cursor-pointer ${
                      needsStay === true
                        ? "border-navy bg-navy/[0.03] shadow-md"
                        : "border-border hover:border-navy/30 hover:bg-navy/[0.01]"
                    }`}
                  >
                    {needsStay === true && (
                      <div className="absolute top-3 right-3 flex h-5 w-5 items-center justify-center rounded-full bg-navy">
                        <Check className="h-3 w-3 text-white" />
                      </div>
                    )}
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors ${
                        needsStay === true
                          ? "bg-navy text-white"
                          : "bg-navy/5 text-navy"
                      }`}
                    >
                      <BedDouble className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-base font-semibold text-navy">
                        Yes, I need stay
                      </p>
                      <p className="mt-1 text-sm text-fg-muted">
                        Workshop + Accommodation
                      </p>
                    </div>
                    <PriceTag amount={PRICING.industry_stay} />
                    <p className="text-xs text-fg-muted">Inclusive of GST</p>
                  </button>

                  {/* Without Stay */}
                  <button
                    type="button"
                    onClick={() => setNeedsStay(false)}
                    className={`group relative flex flex-col items-center gap-3 rounded-xl border-2 p-6 text-center transition-all cursor-pointer ${
                      needsStay === false
                        ? "border-navy bg-navy/[0.03] shadow-md"
                        : "border-border hover:border-navy/30 hover:bg-navy/[0.01]"
                    }`}
                  >
                    {needsStay === false && (
                      <div className="absolute top-3 right-3 flex h-5 w-5 items-center justify-center rounded-full bg-navy">
                        <Check className="h-3 w-3 text-white" />
                      </div>
                    )}
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors ${
                        needsStay === false
                          ? "bg-navy text-white"
                          : "bg-navy/5 text-navy"
                      }`}
                    >
                      <Building2 className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-base font-semibold text-navy">
                        No, workshop only
                      </p>
                      <p className="mt-1 text-sm text-fg-muted">
                        Workshop registration only
                      </p>
                    </div>
                    <PriceTag amount={PRICING.industry_no_stay} />
                    <p className="text-xs text-fg-muted">Inclusive of GST</p>
                  </button>
                </div>
              </div>
            )}

            {/* Summary & Submit */}
            {priceReady && (
              <div className="rounded-2xl border-2 border-navy/10 bg-gradient-to-br from-navy/[0.02] to-transparent p-6 sm:p-8">
                <h2 className="font-display text-lg font-bold text-navy">
                  Registration Summary
                </h2>
                <div className="mt-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-fg-secondary">Category</span>
                    <span className="font-medium text-navy capitalize">
                      {category === "industry"
                        ? "Industry Professional"
                        : "Student"}
                    </span>
                  </div>
                  {category === "industry" && (
                    <div className="flex justify-between">
                      <span className="text-fg-secondary">Accommodation</span>
                      <span className="font-medium text-navy">
                        {needsStay ? "With Stay" : "Without Stay"}
                      </span>
                    </div>
                  )}
                  <div className="my-3 h-px bg-border" />
                  <div className="flex items-center justify-between">
                    <span className="text-base font-semibold text-navy">
                      Total Amount
                    </span>
                    {price !== null && <PriceTag amount={price} />}
                  </div>
                </div>

                <Button
                  variant="gold"
                  size="lg"
                  className="mt-6 w-full"
                  disabled={!formComplete || submitting}
                  onClick={async () => {
                    if (!formComplete || submitting) return;
                    setSubmitting(true);
                    try {
                      const accommodation =
                        category === "student"
                          ? "N/A"
                          : needsStay
                            ? "With Stay"
                            : "Without Stay";
                      const params = new URLSearchParams({
                        name: form.name,
                        email: form.email,
                        phone: form.phone,
                        organization: form.organization,
                        designation: form.designation,
                        category:
                          category === "industry"
                            ? "Industry Professional"
                            : "Student",
                        accommodation,
                        amount: String(price),
                        status: "Payment Pending",
                      });
                      await fetch(`${GOOGLE_SCRIPT_URL}?${params}`, {
                        mode: "no-cors",
                      });
                      window.open(PAYMENT_URL, "_blank");
                      setSubmitted(true);
                    } catch {
                      alert(
                        "Something went wrong. Please try again or contact chandrakant.upadhyay@gmu.edu.in",
                      );
                    } finally {
                      setSubmitting(false);
                    }
                  }}
                >
                  {submitting ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Proceed to Payment"
                  )}
                </Button>
                {!formComplete && (
                  <p className="mt-2 text-center text-xs text-red-500">
                    Please fill in your name and email above to proceed
                  </p>
                )}
                <p className="mt-3 text-center text-xs text-fg-muted">
                  For queries, contact{" "}
                  <a
                    href={`mailto:${WORKSHOP.contactEmail}`}
                    className="text-navy underline underline-offset-2"
                  >
                    {WORKSHOP.contactEmail}
                  </a>
                </p>
              </div>
            )}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
