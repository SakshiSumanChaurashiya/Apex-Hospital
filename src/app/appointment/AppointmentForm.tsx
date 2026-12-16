
"use client";

import { FormEvent, useEffect, useState } from "react";

export default function AppointmentForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [department, setDepartment] = useState("");
  const [date, setDate] = useState("");
  const [today, setToday] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [whatsappURL, setWhatsappURL] = useState("");

  // Calculate today's date after the component mounts
  useEffect(() => {
    const now = new Date();

    const localDate = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, "0"),
      String(now.getDate()).padStart(2, "0"),
    ].join("-");

    setToday(localDate);
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSuccess(false);
    setError("");

    if (!/^[6-9][0-9]{9}$/.test(phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    const message = `Hello Apex Hospital,

I would like to book an appointment.

Name: ${name}
Phone: ${phone}
Department: ${department}
Preferred Date: ${date}

Please contact me regarding my appointment.`;

    const link = `https://wa.me/918447772830?text=${encodeURIComponent(message)}`;

    setWhatsappURL(link);
    setSuccess(true);
  };

  return (
    <section className="bg-[#F7FAFC] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

        {/* LEFT CONTENT */}
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-[#20A464]">
            Book An Appointment
          </p>

          <h2 className="text-3xl font-bold leading-tight text-[#124B7A] sm:text-5xl">
            Book Your Appointment Today
          </h2>

          <p className="mt-5 max-w-xl text-base leading-8 text-gray-600">
            Schedule a consultation with our specialists.
            Fill out the appointment form and contact our hospital
            through WhatsApp.
          </p>

          <div className="mt-9 space-y-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E4F4EC] text-[#20A464]">
                <span className="text-xl">☎</span>
              </div>
              <div>
                <h3 className="font-bold text-[#124B7A]">Call Us</h3>
                <a href="tel:+918447772830" className="text-sm text-gray-600">
                  +91 84477 72830
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E4F4EC] text-[#20A464]">
                <span className="text-xl">◷</span>
              </div>
              <div>
                <h3 className="font-bold text-[#124B7A]">
                  Hospital Availability
                </h3>
                <p className="text-sm text-gray-600">
                  Open 24 Hours, 7 Days a Week
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E4F4EC] text-[#20A464]">
                <span className="text-xl">⌖</span>
              </div>
              <div>
                <h3 className="font-bold text-[#124B7A]">
                  Visit Our Hospital
                </h3>
                <p className="max-w-sm text-sm leading-6 text-gray-600">
                  G87Q+Q75, Shamsul Rd, Khadda Colony,
                  Jaitpur, New Delhi, Delhi 110044
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-lg sm:p-9">
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-[#124B7A]">
              Book an Appointment
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Enter your details to request an appointment.
            </p>
          </div>

          {/* SUCCESS MESSAGE */}
          {success && (
            <div
              role="status"
              className="mb-6 rounded-xl border border-green-200 bg-green-50 p-4 text-green-800"
            >
              <p className="font-bold">
                Appointment Request Prepared Successfully!
              </p>

              <p className="mt-2 text-sm">
                Your details are ready. Click below to send your
                appointment request through WhatsApp.
              </p>

              <a
                href={whatsappURL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block rounded-lg bg-[#20A464] px-6 py-3 font-semibold text-white hover:bg-[#188653]"
              >
                Continue to WhatsApp
              </a>
            </div>
          )}

          {/* ERROR MESSAGE */}
          {error && (
            <div
              role="alert"
              className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* FULL NAME */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Your Full Name *
              </label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-black outline-none placeholder:text-gray-400 focus:border-[#20A464] focus:ring-2 focus:ring-[#20A464]/20"
              />
            </div>

            {/* PHONE NUMBER */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Phone Number *
              </label>
              <input
                type="tel"
                placeholder="Enter 10-digit mobile number"
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                }
                pattern="[6-9][0-9]{9}"
                title="Enter a valid 10-digit Indian mobile number"
                required
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-black outline-none placeholder:text-gray-400 focus:border-[#20A464] focus:ring-2 focus:ring-[#20A464]/20"
              />
            </div>

            {/* DEPARTMENT */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Choose Department *
              </label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                required
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-black outline-none focus:border-[#20A464] focus:ring-2 focus:ring-[#20A464]/20"
              >
                <option value="">Select Department</option>
                <option value="Pediatrics & Child Care">Pediatrics & Child Care</option>
                <option value="Cardiology">Cardiology</option>
                <option value="Orthopedics">Orthopedics</option>
                <option value="Neurology">Neurology</option>
                <option value="General Medicine">General Medicine</option>
                <option value="Ophthalmology">Ophthalmology</option>
                <option value="Dentistry">Dentistry</option>
                <option value="Pathology & Lab">Pathology & Lab</option>
                <option value="OBS & Gynecology">OBS & Gynecology</option>
                <option value="General Surgery">General Surgery</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* APPOINTMENT DATE */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Preferred Appointment Date *
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={today}
                required
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-black outline-none focus:border-[#20A464] focus:ring-2 focus:ring-[#20A464]/20"
              />
            </div>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              className="w-full rounded-lg bg-[#20A464] px-6 py-4 font-bold text-white transition hover:bg-[#188653]"
            >
              Book Now
            </button>

            <p className="text-center text-xs leading-5 text-gray-500">
              Your details will be prepared for WhatsApp.
              Your appointment is not confirmed until the hospital responds.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
