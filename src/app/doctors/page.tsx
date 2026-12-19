
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type Doctor = {
  id: number;
  name: string;
  speciality: string;
  qualification: string;
};

const doctors: Doctor[] = [
  {
    id: 1,
    name: "Dr. Shahbar Saifi",
    speciality: "Pediatrics & Neonatology",
    qualification: "MBBS, DCH • Fellowship in Neonatology",
  },
  {
    id: 2,
    name: "Dr. Imrana Akhtar",
    speciality: "Obstetrics & Gynecology",
    qualification: "MBBS, MS (OBS & Gynecology)",
  },
  {
    id: 3,
    name: "Dr. Sakil Ahmed",
    speciality: "General Physician",
    qualification: "MBBS, FFM, FDM",
  },
  {
    id: 4,
    name: "Dr. Nabab Khan",
    speciality: "Senior RMO",
    qualification: "BAMS",
  },
  {
    id: 5,
    name: "Dr. Rashmi",
    speciality: "Obstetrics & Gynecology",
    qualification: "MBBS, MS (OBS & Gynecology)",
  },
  {
    id: 6,
    name: "Dr. Iram Habeeb",
    speciality: "Obstetrics & Gynecology / Senior RMO",
    qualification: "BUMS, MD (OBS & Gynae)",
  },
  {
    id: 7,
    name: "Dr. Viqar",
    speciality: "General & Laparoscopic Surgery",
    qualification: "MBBS, MS",
  },
  {
    id: 8,
    name: "Dr. Iqra Saifi",
    speciality: "Obstetrics & Gynecology / RMO",
    qualification: "BUMS",
  },
  {
    id: 9,
    name: "Dr. Asma Baseer",
    speciality: "Obstetrics & Gynecology",
    qualification: "MBBS, MS (OBS & Gynecology)",
  },
  {
    id: 10,
    name: "Dr. Reetu",
    speciality: "Obstetrics & Gynecology",
    qualification: "MBBS, MS (OBS & Gynecology)",
  },
  {
    id: 11,
    name: "Dr. Danish Hussain",
    speciality: "Urology & Surgery",
    qualification: "MBBS, MS",
  },
  {
    id: 12,
    name: "Dr. Istikhar Ahmed",
    speciality: "Gastroenterology",
    qualification: "MBBS, MS",
  },
  {
    id: 13,
    name: "Dr. Zameer",
    speciality: "Anesthesia & Critical Care",
    qualification: "MBBS, MD",
  },
  {
    id: 14,
    name: "Dr. Nadeem",
    speciality: "Orthopedic Surgery",
    qualification: "MBBS, MS",
  },
  {
    id: 15,
    name: "Dr. Sameena Asfaq",
    speciality: "Cardiology",
    qualification: "MBBS, MD",
  },
  {
    id: 16,
    name: "Dr. Nida",
    speciality: "Obstetrics & Gynecology",
    qualification: "MBBS, MS",
  },
  {
    id: 17,
    name: "Dr. Abdul Qadir",
    speciality: "Ophthalmology",
    qualification: "MBBS, DOMS",
  },
  {
    id: 18,
    name: "Dr. Naeem Ahmad Siddiqui",
    speciality: "ENT",
    qualification: "MBBS, DNB",
  },
];

function DoctorIcon() {
  return (
    <svg
      viewBox="0 0 100 100"
      className="h-20 w-20 text-[#124B7A] sm:h-24 sm:w-24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="50" cy="30" r="17" />
      <path d="M19 88c2-20 14-31 31-31s29 11 31 31" />
      <path d="M50 58v20m-10-10h20" />
    </svg>
  );
}

export default function DoctorsPage() {
  const [search, setSearch] = useState("");
  const [selectedSpeciality, setSelectedSpeciality] = useState("All");

  const specialities = useMemo(() => {
    return [
      "All",
      ...Array.from(
        new Set(doctors.map((doctor) => doctor.speciality))
      ).sort(),
    ];
  }, []);

  const filteredDoctors = useMemo(() => {
    return doctors.filter((doctor) => {
      const matchesSearch =
        doctor.name.toLowerCase().includes(search.toLowerCase()) ||
        doctor.speciality.toLowerCase().includes(search.toLowerCase());

      const matchesSpeciality =
        selectedSpeciality === "All" ||
        doctor.speciality === selectedSpeciality;

      return matchesSearch && matchesSpeciality;
    });
  }, [search, selectedSpeciality]);

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F7FAFC]">
      {/* HERO SECTION */}
      <section className="bg-[#124B7A] px-4 py-14 text-center text-white sm:px-6 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-100">
            Our Medical Team
          </p>

          <h1 className="text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            Meet Our Expert Doctors
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
            Our experienced medical professionals are dedicated to
            providing quality healthcare, compassionate treatment,
            and personalized attention to every patient.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <div className="rounded-lg bg-white/10 px-5 py-3">
              <p className="text-2xl font-bold">18+</p>
              <p className="text-xs text-blue-100">Medical Professionals</p>
            </div>

            <div className="rounded-lg bg-white/10 px-5 py-3">
              <p className="text-2xl font-bold">24/7</p>
              <p className="text-xs text-blue-100">Patient Care</p>
            </div>
          </div>
        </div>
      </section>

      {/* DOCTORS SECTION */}
      <section className="px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-7xl">
          {/* SECTION HEADING */}
          <div className="mb-8 text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#20A464]">
              Experienced Specialists
            </p>

            <h2 className="mt-2 text-2xl font-bold text-[#124B7A] sm:text-3xl">
              Our Doctors
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-600 sm:text-base">
              Find the right specialist for your healthcare needs.
            </p>
          </div>

          {/* SEARCH AND FILTER */}
          <div className="mx-auto mb-10 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="doctor-search"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Search Doctor
              </label>

              <input
                id="doctor-search"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by doctor or speciality..."
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-[#124B7A] focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="speciality-filter"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Filter by Speciality
              </label>

              <select
                id="speciality-filter"
                value={selectedSpeciality}
                onChange={(event) =>
                  setSelectedSpeciality(event.target.value)
                }
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-[#124B7A] focus:ring-2 focus:ring-blue-100"
              >
                {specialities.map((speciality) => (
                  <option key={speciality} value={speciality}>
                    {speciality === "All"
                      ? "All Specialities"
                      : speciality}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* RESULT COUNT */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-gray-600">
              Showing{" "}
              <span className="font-bold text-[#124B7A]">
                {filteredDoctors.length}
              </span>{" "}
              of {doctors.length} doctors
            </p>

            {(search || selectedSpeciality !== "All") && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setSelectedSpeciality("All");
                }}
                className="text-sm font-semibold text-[#124B7A] underline underline-offset-4 hover:text-[#20A464]"
              >
                Clear Filters
              </button>
            )}
          </div>

          {/* DOCTOR CARDS */}
          {filteredDoctors.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {filteredDoctors.map((doctor) => (
                <article
                  key={doctor.id}
                  className="group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  {/* PROFILE AVATAR */}
                  <div className="flex h-48 items-center justify-center bg-[#E8F0F7] sm:h-52">
                    <div className="flex h-32 w-32 items-center justify-center rounded-full border-4 border-white bg-white shadow-sm sm:h-36 sm:w-36">
                      <DoctorIcon />
                    </div>
                  </div>

                  {/* DOCTOR DETAILS */}
                  <div className="p-5 sm:p-6">
                    <h3 className="text-lg font-bold text-[#124B7A] transition group-hover:text-[#20A464] sm:text-xl">
                      {doctor.name}
                    </h3>

                    <p className="mt-2 text-sm font-semibold text-[#20A464]">
                      {doctor.speciality}
                    </p>

                    <div className="mt-4 border-t border-gray-100 pt-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                        Qualification
                      </p>

                      <p className="mt-2 text-sm leading-6 text-gray-700">
                        {doctor.qualification}
                      </p>
                    </div>

                    {/* APPOINTMENT BUTTON */}
                    <Link
                      href={`/appointment?doctor=${encodeURIComponent(
                        doctor.name
                      )}`}
                      className="mt-6 flex w-full items-center justify-center rounded-lg bg-[#124B7A] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#20A464] focus:outline-none focus:ring-2 focus:ring-[#124B7A] focus:ring-offset-2"
                    >
                      Book Appointment
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            /* NO RESULTS */
            <div className="rounded-xl border border-gray-200 bg-white px-5 py-12 text-center">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#E8F0F7]">
                <DoctorIcon />
              </div>

              <h3 className="mt-5 text-xl font-bold text-[#124B7A]">
                No Doctors Found
              </h3>

              <p className="mt-2 text-sm text-gray-600">
                Try searching with another name or speciality.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setSelectedSpeciality("All");
                }}
                className="mt-5 rounded-lg bg-[#124B7A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#20A464]"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* APPOINTMENT CTA */}
      <section className="bg-[#E8F0F7] px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-bold text-[#124B7A] sm:text-3xl">
            Need Medical Assistance?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
            Book an appointment with our medical team. We are here
            to help you receive the care you need.
          </p>

          <Link
            href="/appointment"
            className="mt-7 inline-flex items-center justify-center rounded-lg bg-[#20A464] px-7 py-3 font-semibold text-white transition hover:bg-[#16834F] focus:outline-none focus:ring-2 focus:ring-[#20A464] focus:ring-offset-2"
          >
            Book Your Appointment
          </Link>
        </div>
      </section>
    </main>
  );
}
