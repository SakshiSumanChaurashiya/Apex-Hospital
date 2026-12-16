
"use client";

import { useState, type FormEvent } from "react";

const doctors = [
  "Dr. Shahbar Saifi",
  "Dr. Imrana Akhtar",
  "Dr. Sakil Ahmed",
  "Dr. Nabab Khan",
  "Dr. Rashmi",
  "Dr. Iram Habeeb",
  "Dr. Viqar",
  "Dr. Iqra Saifi",
  "Dr. Asma Baseer",
  "Dr. Reetu",
  "Dr. Danish Hussain",
  "Dr. Istikhar Ahmed",
  "Dr. Zameer",
  "Dr. Nadeem",
  "Dr. Sameena Asfaq",
  "Dr. Nida",
  "Dr. Abdul Qadir",
  "Dr. Naeem Ahmad Siddiqui",
];

const departments = [
  "Pediatrics & Child Care",
  "Cardiology",
  "Orthopedics",
  "Neurology",
  "General Medicine",
  "Obstetrics & Gynecology",
  "Ophthalmology",
  "Dentistry",
  "Pathology & Lab",
  "General Surgery",
  "Urology",
  "Gastroenterology",
  "ENT",
];

const inputClass =
  "w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-black placeholder:text-gray-400 outline-none transition focus:border-[#20A464] focus:ring-2 focus:ring-[#20A464]/20";

export default function AppointmentForm() {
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

    const appointmentData = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      department: formData.get("department"),
      doctor: formData.get("doctor"),
      date: formData.get("date"),
      time: formData.get("time"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/appointment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(appointmentData),
      });

      const responseText = await response.text();

      let result;

      try {
        result = responseText ? JSON.parse(responseText) : null;
      } catch {
        throw new Error(
          `Invalid server response. Status: ${response.status}`
        );
      }

      if (!response.ok || !result?.success) {
        throw new Error(
          result?.message || "Unable to submit your appointment request."
        );
      }

      setStatus({
        type: "success",
        message:
          "Your appointment request has been submitted successfully. Our team will contact you for confirmation.",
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
    <section className="min-h-screen bg-[#F7FAFC] px-5 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-4xl">

        {/* HEADING */}
        <div className="mb-10 text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-[#20A464]">
            Book Your Visit
          </p>

          <h1 className="mt-3 text-3xl font-bold text-[#124B7A] sm:text-4xl">
            Book an Appointment
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
            Schedule an appointment with our hospital team.
            Please provide your details and preferred appointment
            information below.
          </p>
        </div>

        {/* FORM CARD */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-10">

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* PERSONAL DETAILS */}
            <div>
              <h2 className="mb-5 text-xl font-bold text-[#124B7A]">
                Personal Information
              </h2>

              <div className="grid gap-5 sm:grid-cols-2">

                {/* NAME */}
                <div>
                  <label
                    htmlFor="appointment-name"
                    className="mb-2 block text-sm font-semibold text-[#124B7A]"
                  >
                    Full Name *
                  </label>

                  <input
                    id="appointment-name"
                    name="name"
                    type="text"
                    placeholder="Enter your full name"
                    required
                    maxLength={100}
                    autoComplete="name"
                    className={inputClass}
                  />
                </div>

                {/* EMAIL */}
                <div>
                  <label
                    htmlFor="appointment-email"
                    className="mb-2 block text-sm font-semibold text-[#124B7A]"
                  >
                    Email Address *
                  </label>

                  <input
                    id="appointment-email"
                    name="email"
                    type="email"
                    placeholder="Enter your email address"
                    required
                    maxLength={150}
                    autoComplete="email"
                    className={inputClass}
                  />
                </div>

                {/* PHONE */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="appointment-phone"
                    className="mb-2 block text-sm font-semibold text-[#124B7A]"
                  >
                    Phone Number *
                  </label>

                  <input
                    id="appointment-phone"
                    name="phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    required
                    minLength={10}
                    maxLength={15}
                    autoComplete="tel"
                    className={inputClass}
                  />
                </div>

              </div>
            </div>

            <div className="border-t border-gray-100" />

            {/* APPOINTMENT DETAILS */}
            <div>
              <h2 className="mb-5 text-xl font-bold text-[#124B7A]">
                Appointment Details
              </h2>

              <div className="grid gap-5 sm:grid-cols-2">

                {/* DEPARTMENT */}
                <div>
                  <label
                    htmlFor="appointment-department"
                    className="mb-2 block text-sm font-semibold text-[#124B7A]"
                  >
                    Select Department *
                  </label>

                  <select
                    id="appointment-department"
                    name="department"
                    required
                    defaultValue=""
                    className={inputClass}
                  >
                    <option value="" disabled>
                      Choose a department
                    </option>

                    {departments.map((department) => (
                      <option key={department} value={department}>
                        {department}
                      </option>
                    ))}
                  </select>
                </div>

                {/* DOCTOR */}
                <div>
                  <label
                    htmlFor="appointment-doctor"
                    className="mb-2 block text-sm font-semibold text-[#124B7A]"
                  >
                    Preferred Doctor
                  </label>

                  <select
                    id="appointment-doctor"
                    name="doctor"
                    defaultValue=""
                    className={inputClass}
                  >
                    <option value="">
                      Any Available Doctor
                    </option>

                    {doctors.map((doctor) => (
                      <option key={doctor} value={doctor}>
                        {doctor}
                      </option>
                    ))}
                  </select>
                </div>

                {/* DATE */}
                <div>
                  <label
                    htmlFor="appointment-date"
                    className="mb-2 block text-sm font-semibold text-[#124B7A]"
                  >
                    Preferred Date *
                  </label>

                  <input
                    id="appointment-date"
                    name="date"
                    type="date"
                    required
                    min={new Date().toLocaleDateString("en-CA")}
                    className={inputClass}
                  />
                </div>

                {/* TIME */}
                <div>
                  <label
                    htmlFor="appointment-time"
                    className="mb-2 block text-sm font-semibold text-[#124B7A]"
                  >
                    Preferred Time *
                  </label>

                  <select
                    id="appointment-time"
                    name="time"
                    required
                    defaultValue=""
                    className={inputClass}
                  >
                    <option value="" disabled>
                      Select preferred time
                    </option>
                    <option value="Morning">Morning</option>
                    <option value="Afternoon">Afternoon</option>
                    <option value="Evening">Evening</option>
                  </select>
                </div>

              </div>
            </div>

            <div className="border-t border-gray-100" />

            {/* MESSAGE */}
            <div>
              <label
                htmlFor="appointment-message"
                className="mb-2 block text-sm font-semibold text-[#124B7A]"
              >
                Additional Message
              </label>

              <textarea
                id="appointment-message"
                name="message"
                rows={4}
                maxLength={2000}
                placeholder="Describe your concern or any additional information..."
                className={`${inputClass} resize-y`}
              />
            </div>

            {/* STATUS */}
            {status && (
              <div
                role="status"
                aria-live="polite"
                className={`rounded-lg border p-4 text-sm ${
                  status.type === "success"
                    ? "border-green-200 bg-green-50 text-green-800"
                    : "border-red-200 bg-red-50 text-red-700"
                }`}
              >
                {status.message}
              </div>
            )}

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#20A464] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#188653] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124B7A] focus-visible:ring-offset-2"
            >
              {loading ? "Submitting Request..." : "Book Appointment"}
            </button>

            <p className="text-center text-xs leading-5 text-gray-500">
              Submitting this form sends an appointment request.
              Your appointment is not confirmed until the hospital
              team contacts you.
            </p>

          </form>
        </div>

        {/* EMERGENCY INFORMATION */}
        <div className="mt-8 rounded-xl border border-red-100 bg-white p-5 text-center">
          <h3 className="font-bold text-[#C62828]">
            Need Emergency Assistance?
          </h3>

          <p className="mt-2 text-sm text-gray-600">
            For medical emergencies, please call the hospital directly.
          </p>

          <a
            href="tel:+918447772830"
            className="mt-3 inline-block text-sm font-bold text-[#C62828] hover:underline"
          >
            +91 84477 72830
          </a>
        </div>

      </div>
    </section>
  );
}
