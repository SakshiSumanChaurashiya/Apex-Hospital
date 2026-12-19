
"use client";

import { useState, type FormEvent } from "react";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);

  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setStatus(null);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const contactData = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(contactData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to send your message."
        );
      }

      setStatus({
        type: "success",
        message: "Thank you! Your message has been sent successfully.",
      });

      form.reset();
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F7FAFC]">

      {/* HERO SECTION */}
      <section className="bg-[#124B7A] px-5 py-16 text-center text-white sm:py-20">
        <div className="mx-auto max-w-4xl">

          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-[#20A464]">
            We Are Here For You
          </p>

          <h1 className="text-4xl font-bold sm:text-5xl">
            Contact Apex Hospital
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100">
            We are here to help you with your healthcare needs.
            Contact our team for enquiries and assistance.
          </p>

        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-2 lg:px-12">

        {/* LEFT: CONTACT INFORMATION */}
        <div>

          <p className="text-sm font-bold uppercase tracking-widest text-[#20A464]">
            Get In Touch
          </p>

          <h2 className="mt-3 text-3xl font-bold text-[#124B7A]">
            We Would Love to Hear From You
          </h2>

          <p className="mt-5 max-w-xl leading-8 text-gray-600">
            Contact Apex Hospital for general enquiries,
            appointment assistance and hospital information.
            Our team is available to assist you.
          </p>

          <div className="mt-8 space-y-5">

            {/* ADDRESS */}
            <div className="flex gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#E4F4EC] text-[#20A464]">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </div>

              <div className="min-w-0">
                <h3 className="font-bold text-[#124B7A]">
                  Hospital Address
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  G87Q+Q75, Shamsul Rd, Khadda Colony,
                  Jaitpur, New Delhi, Delhi 110044
                </p>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=G87Q%2BQ75%2C+Shamsul+Rd%2C+Khadda+Colony%2C+Jaitpur%2C+New+Delhi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-sm font-semibold text-[#20A464] hover:underline"
                >
                  Get Directions →
                </a>
              </div>

            </div>

            {/* PHONE */}
            <div className="flex gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#E4F4EC] text-[#20A464]">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.19 18a19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.09 3.18 2 2 0 0 1 4.08 1h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.06 8.94a16 16 0 0 0 6 6l1.31-1.27a2 2 0 0 1 2.11-.45c.9.35 1.84.58 2.8.7A2 2 0 0 1 22 16.92Z" />
                </svg>
              </div>

              <div>
                <h3 className="font-bold text-[#124B7A]">
                  Phone Number
                </h3>

                <a
                  href="tel:+918447772830"
                  className="mt-2 block text-sm text-gray-600 transition hover:text-[#20A464]"
                >
                  +91 84477 72830
                </a>

                <p className="mt-2 text-xs font-medium text-[#20A464]">
                  24×7 Emergency Contact
                </p>
              </div>

            </div>

            {/* EMAIL */}
            <div className="flex gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#E4F4EC] text-[#20A464]">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </div>

              <div className="min-w-0">
                <h3 className="font-bold text-[#124B7A]">
                  Email Address
                </h3>

                <a
                  href="mailto:apex2025hospital@gmail.com"
                  className="mt-2 block break-all text-sm text-gray-600 transition hover:text-[#20A464]"
                >
                  apex2025hospital@gmail.com
                </a>
              </div>

            </div>

            {/* OPENING HOURS */}
            <div className="flex gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#E4F4EC] text-[#20A464]">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
              </div>

              <div>
                <h3 className="font-bold text-[#124B7A]">
                  Opening Hours
                </h3>

                <p className="mt-2 text-sm text-gray-600">
                  Open 24 Hours
                </p>
              </div>

            </div>

          </div>
        </div>

        {/* RIGHT: CONTACT FORM */}
        <div className="h-fit rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">

          <p className="text-sm font-bold uppercase tracking-widest text-[#20A464]">
            Contact Us
          </p>

          <h2 className="mt-3 text-2xl font-bold text-[#124B7A]">
            Send Us a Message
          </h2>

          <p className="mt-3 text-sm leading-6 text-gray-600">
            Fill out the form below. Our hospital team can
            contact you regarding your enquiry.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-7 space-y-5"
          >

            {/* NAME */}
            <div>
              <label
                htmlFor="contact-name"
                className="mb-2 block text-sm font-semibold text-[#124B7A]"
              >
                Full Name *
              </label>

              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                required
                maxLength={100}
                autoComplete="name"
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-black placeholder:text-gray-400 outline-none transition focus:border-[#20A464] focus:ring-2 focus:ring-[#20A464]/20"
              />
            </div>

            {/* EMAIL */}
            <div>
              <label
                htmlFor="contact-email"
                className="mb-2 block text-sm font-semibold text-[#124B7A]"
              >
                Email Address *
              </label>

              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="Enter your email address"
                required
                maxLength={150}
                autoComplete="email"
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-black placeholder:text-gray-400 outline-none transition focus:border-[#20A464] focus:ring-2 focus:ring-[#20A464]/20"
              />
            </div>

            {/* PHONE */}
            <div>
              <label
                htmlFor="contact-phone"
                className="mb-2 block text-sm font-semibold text-[#124B7A]"
              >
                Phone Number *
              </label>

              <input
                id="contact-phone"
                name="phone"
                type="tel"
                placeholder="Enter your phone number"
                required
                minLength={10}
                maxLength={15}
                autoComplete="tel"
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-black placeholder:text-gray-400 outline-none transition focus:border-[#20A464] focus:ring-2 focus:ring-[#20A464]/20"
              />
            </div>

            {/* MESSAGE */}
            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block text-sm font-semibold text-[#124B7A]"
              >
                Your Message *
              </label>

              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Write your message here..."
                required
                maxLength={3000}
                className="w-full resize-y rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-black placeholder:text-gray-400 outline-none transition focus:border-[#20A464] focus:ring-2 focus:ring-[#20A464]/20"
              />
            </div>

            {/* STATUS MESSAGE */}
            {status && (
              <div
                role="status"
                aria-live="polite"
                className={`rounded-lg p-4 text-sm ${
                  status.type === "success"
                    ? "border border-green-200 bg-green-50 text-green-800"
                    : "border border-red-200 bg-red-50 text-red-700"
                }`}
              >
                {status.message}
              </div>
            )}

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#20A464] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#188653] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124B7A] focus-visible:ring-offset-2"
            >
              {loading ? "Sending Message..." : "Send Message"}
            </button>

            <p className="text-xs leading-5 text-gray-500">
              Your contact details will be sent to the hospital
              email for enquiry purposes.
            </p>

          </form>
        </div>

      </section>

      {/* EMERGENCY CTA */}
      <section className="px-5 pb-16 sm:px-8">
        <div className="mx-auto max-w-7xl rounded-2xl bg-[#124B7A] px-6 py-12 text-center sm:px-12">

          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Need Emergency Assistance?
          </h2>

          <p className="mt-4 text-sm leading-7 text-blue-100">
            For emergency assistance, contact Apex Hospital directly.
          </p>

          <a
            href="tel:+918447772830"
            className="mt-7 inline-flex rounded-lg bg-[#20A464] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#188653]"
          >
            Call +91 84477 72830
          </a>

        </div>
      </section>

    </div>
  );
}
