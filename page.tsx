
"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

type Doctor = {
  id: number;
  name: string;
  speciality: string;
  qualification: string;
  image?: string;
};

const doctors: Doctor[] = [
  {
    id: 1,
    name: "Dr. Shahbar Saifi",
    speciality: "Pediatrics & Neonatology",
    qualification: "MBBS, DCH • Fellowship in Neonatology",
    image: "/images/doctors/shahbar-saifi.jpg",
  },
  {
    id: 2,
    name: "Dr. Imrana Akhtar",
    speciality: "Obstetrics & Gynecology",
    qualification: "MBBS, MS (OBS & Gynecology)",
    image: "/images/doctors/imrana-akhtar.jpg",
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
      width="52"
      height="52"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="7" r="4" />
      <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
      <path d="M12 11v5m-2.5-2.5h5" />
    </svg>
  );
}

export default function DoctorsPage() {
  const [search, setSearch] = useState("");
  const [selectedSpeciality, setSelectedSpeciality] =
    useState("All Specialities");

  const specialities = [
    "All Specialities",
    ...Array.from(
      new Set(doctors.map((doctor) => doctor.speciality))
    ),
  ];

  const filteredDoctors = useMemo(() => {
    return doctors.filter((doctor) => {
      const searchText = search.toLowerCase().trim();

      const matchesSearch =
        doctor.name.toLowerCase().includes(searchText) ||
        doctor.speciality.toLowerCase().includes(searchText);

      const matchesSpeciality =
        selectedSpeciality === "All Specialities" ||
        doctor.speciality === selectedSpeciality;

      return matchesSearch && matchesSpeciality;
    });
  }, [search, selectedSpeciality]);

  return (
    <main className="min-h-screen bg-[#F7FAFC]">

      {/* HERO SECTION */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

          <div className="mb-8 text-sm text-gray-500">
            <Link href="/" className="transition hover:text-[#20A464]">
              Home
            </Link>

            <span className="mx-2">/</span>

            <span className="font-semibold text-[#124B7A]">
              Doctors
            </span>
          </div>

          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-[#20A464]">
              Our Medical Team
            </p>

            <h1 className="text-4xl font-bold leading-tight text-[#124B7A] sm:text-5xl">
              Meet Our Expert Doctors
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-600">
              Meet our medical professionals and explore their
              specialities and qualifications.
            </p>
          </div>
        </div>
      </section>

      {/* SEARCH AND FILTER */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#124B7A]">
              Find a Doctor
            </h2>

            <p className="mt-2 text-sm text-gray-600">
              Search by doctor name or speciality.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">

            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search doctor or speciality..."
              aria-label="Search doctors"
              className="w-full rounded-xl border border-gray-200 bg-white px-5 py-4 text-sm text-[#124B7A] outline-none transition focus:border-[#20A464] focus:ring-2 focus:ring-[#20A464]/20"
            />

            <select
              value={selectedSpeciality}
              onChange={(e) => setSelectedSpeciality(e.target.value)}
              aria-label="Filter doctors by speciality"
              className="w-full rounded-xl border border-gray-200 bg-white px-5 py-4 text-sm text-[#124B7A] outline-none transition focus:border-[#20A464] focus:ring-2 focus:ring-[#20A464]/20"
            >
              {specialities.map((speciality) => (
                <option key={speciality} value={speciality}>
                  {speciality}
                </option>
              ))}
            </select>

          </div>
        </div>
      </section>

      {/* DOCTORS DIRECTORY */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

          <div className="mb-8 flex flex-wrap items-center justify-between gap-3">

            <h2 className="text-2xl font-bold text-[#124B7A]">
              Our Doctors
            </h2>

            <p className="text-sm font-medium text-gray-600">
              {filteredDoctors.length}{" "}
              {filteredDoctors.length === 1 ? "Doctor" : "Doctors"} Found
            </p>

          </div>

          {filteredDoctors.length > 0 ? (

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

              {filteredDoctors.map((doctor) => (

                <article
                  key={doctor.id}
                  className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#20A464]/40 hover:shadow-lg"
                >

                  {/* DOCTOR IMAGE / FALLBACK */}
                  <div className="relative flex h-52 w-full items-center justify-center overflow-hidden bg-[#E4F4EC] text-[#20A464]">

                    <DoctorIcon />

                    {doctor.image && (
                      <Image
                        src={doctor.image}
                        alt={doctor.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-center"
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                        }}
                      />
                    )}

                  </div>

                  {/* DOCTOR DETAILS */}
                  <div className="p-6">

                    <span className="inline-flex max-w-full rounded-full bg-[#E4F4EC] px-3 py-1.5 text-xs font-semibold leading-5 text-[#188653]">
                      {doctor.speciality}
                    </span>

                    <h3 className="mt-4 text-xl font-bold text-[#124B7A]">
                      {doctor.name}
                    </h3>

                    <p className="mt-3 min-h-12 text-sm leading-6 text-gray-600">
                      {doctor.qualification}
                    </p>

                    {/* APPOINTMENT BUTTON */}
                    <div className="mt-6 border-t border-gray-100 pt-5">

                      <Link
                        href={`/appointment?doctor=${encodeURIComponent(doctor.name)}`}
                        className="flex w-full items-center justify-center rounded-lg bg-[#20A464] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#188653] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#20A464] focus-visible:ring-offset-2"
                      >
                        Book Appointment
                      </Link>

                    </div>
                  </div>

                </article>

              ))}

            </div>

          ) : (

            /* NO DOCTORS FOUND */
            <div className="rounded-2xl border border-gray-200 bg-white px-5 py-16 text-center">

              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#E4F4EC] text-[#20A464]">
                <DoctorIcon />
              </div>

              <h3 className="text-xl font-bold text-[#124B7A]">
                No Doctors Found
              </h3>

              <p className="mt-3 text-sm text-gray-600">
                Try searching with another name or speciality.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setSelectedSpeciality("All Specialities");
                }}
                className="mt-6 rounded-lg bg-[#20A464] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#188653]"
              >
                Clear Filters
              </button>

            </div>

          )}

        </div>
      </section>

      {/* APPOINTMENT CTA */}
      <section className="bg-[#124B7A] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">

          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-[#20A464]">
            Patient-Focused Care
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Your Health Is Our Priority
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-gray-200">
            Contact Apex Hospital to enquire about appointments
            with our medical professionals.
          </p>

          <Link
            href="/appointment"
            className="mt-8 inline-flex items-center justify-center rounded-lg bg-[#20A464] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#188653] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#124B7A]"
          >
            Book an Appointment
          </Link>

        </div>
      </section>

    </main>
  );
}
