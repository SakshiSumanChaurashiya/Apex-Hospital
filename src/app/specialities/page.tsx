
import Link from "next/link";

type Speciality = {
  id: number;
  name: string;
  description: string;
  icon: string;
};

const specialities: Speciality[] = [
  {
    id: 1,
    name: "Cardiology",
    description: "Heart health and cardiac care for patients.",
    icon: "heart",
  },
  {
    id: 2,
    name: "Orthopaedics",
    description: "Care for bones, joints, muscles and mobility.",
    icon: "bone",
  },
  {
    id: 3,
    name: "Neurology",
    description: "Care for brain and nervous system conditions.",
    icon: "brain",
  },
  {
    id: 4,
    name: "Paediatrics",
    description: "Healthcare services for infants and children.",
    icon: "baby",
  },
  {
    id: 5,
    name: "Gynaecology",
    description: "Healthcare for women's reproductive health.",
    icon: "women",
  },
  {
    id: 6,
    name: "Dermatology",
    description: "Diagnosis and treatment of skin conditions.",
    icon: "skin",
  },
  {
    id: 7,
    name: "General Medicine",
    description: "Consultations and care for common illnesses.",
    icon: "medical",
  },
  {
    id: 8,
    name: "Emergency Care",
    description: "Emergency support and urgent medical attention.",
    icon: "emergency",
  },
  {
    id: 9,
    name: "Ophthalmology",
    description: "Eye health and vision-related healthcare.",
    icon: "eye",
  },
  {
    id: 10,
    name: "Dentistry",
    description: "Dental health and oral care services.",
    icon: "tooth",
  },
  {
    id: 11,
    name: "Pathology & Lab",
    description: "Laboratory testing and diagnostic services.",
    icon: "lab",
  },
];

function SpecialityIcon({ name }: { name: string }) {
  const common = {
    width: 30,
    height: 30,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "heart":
      return (
        <svg {...common}>
          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
          <path d="M3 12h5l2-3 3 6 2-3h6" />
        </svg>
      );

    case "bone":
      return (
        <svg {...common}>
          <path d="M7 7a3 3 0 1 1-4-4 3 3 0 0 1 4 4Zm10 10a3 3 0 1 1 4 4 3 3 0 0 1-4-4ZM6 6l12 12" />
          <path d="M17 7a3 3 0 1 0 4-4 3 3 0 0 0-4 4ZM7 17a3 3 0 1 0-4 4 3 3 0 0 0 4-4Z" />
        </svg>
      );

    case "brain":
      return (
        <svg {...common}>
          <path d="M12 4a4 4 0 0 0-7 2.7A4 4 0 0 0 4 14a4 4 0 0 0 4 6h4V4Z" />
          <path d="M12 4a4 4 0 0 1 7 2.7 4 4 0 0 1 1 7.3 4 4 0 0 1-4 6h-4M8 8c2 0 2 2 2 3m-4 3c2-1 4 0 4 2m6-8c-2 0-2 2-2 3m4 3c-2-1-4 0-4 2" />
        </svg>
      );

    case "baby":
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="5" />
          <path d="M7 7h10M9 10h.01M15 10h.01M10 12c1.2 1 2.8 1 4 0M5 21v-2a7 7 0 0 1 14 0v2Z" />
        </svg>
      );

    case "women":
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="5" />
          <path d="M12 13v8m-3-3h6" />
        </svg>
      );

    case "skin":
      return (
        <svg {...common}>
          <path d="M12 3a9 9 0 1 0 9 9" />
          <circle cx="8" cy="9" r="1" />
          <circle cx="14" cy="7" r="1" />
          <circle cx="9" cy="15" r="1" />
          <path d="M17 3v6m-3-3h6" />
        </svg>
      );

    case "medical":
      return (
        <svg {...common}>
          <path d="M12 3v18M3 12h18" />
          <rect x="3" y="3" width="18" height="18" rx="5" />
        </svg>
      );

    case "emergency":
      return (
        <svg {...common}>
          <path d="M12 3 3 7v5c0 5 4 8 9 9 5-1 9-4 9-9V7l-9-4Z" />
          <path d="M12 8v8m-4-4h8" />
        </svg>
      );

    case "eye":
      return (
        <svg {...common}>
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );

    case "tooth":
      return (
        <svg {...common}>
          <path d="M12 3c-2-2-8-1-8 5 0 5 3 13 5 13 2 0 1-7 3-7s1 7 3 7c2 0 5-8 5-13 0-6-6-7-8-5Z" />
        </svg>
      );

    case "lab":
      return (
        <svg {...common}>
          <path d="M9 3h6m-5 0v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3" />
          <path d="M7 15h10m-8-3h6" />
        </svg>
      );

    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
        </svg>
      );
  }
}

export default function SpecialitiesPage() {
  return (
    <main className="min-h-screen bg-[#F7FAFC]">

      {/* HERO SECTION */}
      <section className="bg-[#124B7A] px-5 py-20 text-center sm:py-24">
        <div className="mx-auto max-w-4xl">

          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#20A464]">
            Apex Hospital
          </p>

          <h1 className="text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            Our Specialities
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-200 sm:text-lg">
            Comprehensive healthcare services across multiple
            medical departments, focused on patient needs and well-being.
          </p>

        </div>
      </section>

      {/* SPECIALITIES SECTION */}
      <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-7xl">

          {/* SECTION HEADING */}
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#20A464]">
              Our Medical Departments
            </p>

            <h2 className="text-3xl font-bold text-[#124B7A] sm:text-4xl">
              Healthcare for Every Need
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-gray-600">
              Explore our medical specialities and discover
              healthcare services available at Apex Hospital.
            </p>
          </div>

          {/* SPECIALITY CARDS */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {specialities.map((speciality) => (
              <article
                key={speciality.id}
                className="group flex flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#20A464]/40 hover:shadow-md"
              >

                {/* ICON */}
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#E4F4EC] text-[#20A464] transition-colors group-hover:bg-[#20A464] group-hover:text-white">
                  <SpecialityIcon name={speciality.icon} />
                </div>

                {/* CONTENT */}
                <h3 className="text-xl font-bold text-[#124B7A]">
                  {speciality.name}
                </h3>

                <p className="mt-3 min-h-14 text-sm leading-7 text-gray-600">
                  {speciality.description}
                </p>

                {/* LINK */}
                <div className="mt-auto border-t border-gray-100 pt-5">
                  <Link
                    href="/doctors"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#20A464] transition hover:text-[#124B7A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#20A464] focus-visible:ring-offset-2"
                  >
                    View Doctors
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14m-7-7 7 7-7 7" />
                    </svg>
                  </Link>
                </div>

              </article>
            ))}

          </div>
        </div>
      </section>

      {/* APPOINTMENT CTA */}
      <section className="bg-white px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-5xl rounded-2xl bg-[#124B7A] px-6 py-12 text-center sm:px-12 sm:py-16">

          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-[#20A464]">
            Your Health Matters
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Need Medical Assistance?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-gray-200">
            Contact Apex Hospital to enquire about our medical
            departments and appointment availability.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">

            <Link
              href="/appointment"
              className="inline-flex items-center justify-center rounded-lg bg-[#20A464] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#188653] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#124B7A]"
            >
              Book Appointment
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg border border-white px-8 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-[#124B7A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Contact Us
            </Link>

          </div>
        </div>
      </section>

    </main>
  );
}
