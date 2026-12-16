
import Link from "next/link";

type Facility = {
  id: number;
  name: string;
  description: string;
  icon: string;
};

const facilities: Facility[] = [
  {
    id: 1,
    name: "Emergency Services",
    description:
      "Emergency medical assistance and support for urgent healthcare needs.",
    icon: "emergency",
  },
  {
    id: 2,
    name: "Operation Theatre",
    description:
      "Dedicated surgical spaces designed for medical procedures.",
    icon: "surgery",
  },
  {
    id: 3,
    name: "Diagnostic Laboratory",
    description:
      "Laboratory testing and diagnostic investigation services.",
    icon: "lab",
  },
  {
    id: 4,
    name: "Radiology",
    description:
      "Diagnostic imaging services to support patient evaluation.",
    icon: "radiology",
  },
  {
    id: 5,
    name: "Patient Rooms",
    description:
      "Patient accommodation designed for comfort and recovery.",
    icon: "room",
  },
  {
    id: 6,
    name: "Pharmacy",
    description:
      "Convenient access to medicines and pharmacy services.",
    icon: "pharmacy",
  },
  {
    id: 7,
    name: "Intensive Care Unit",
    description:
      "Specialised monitoring and critical patient care.",
    icon: "icu",
  },
  {
    id: 8,
    name: "Ambulance Services",
    description:
      "Patient transportation and emergency support services.",
    icon: "ambulance",
  },
];

function FacilityIcon({ name }: { name: string }) {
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
    case "emergency":
      return (
        <svg {...common}>
          <path d="M12 3 3 7v5c0 5 4 8 9 9 5-1 9-4 9-9V7l-9-4Z" />
          <path d="M12 8v8m-4-4h8" />
        </svg>
      );

    case "surgery":
      return (
        <svg {...common}>
          <path d="M4 20h16M6 17l4-4 3 2 5-7" />
          <path d="m15 8 3-1 1 3" />
          <circle cx="8" cy="6" r="2" />
          <path d="M8 8v3" />
        </svg>
      );

    case "lab":
      return (
        <svg {...common}>
          <path d="M9 3h6m-5 0v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3" />
          <path d="M7 15h10m-8-3h6" />
        </svg>
      );

    case "radiology":
      return (
        <svg {...common}>
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <circle cx="12" cy="10" r="3" />
          <path d="M8 17h8m-4-1v2" />
        </svg>
      );

    case "room":
      return (
        <svg {...common}>
          <path d="M3 20V8m18 12V8M3 15h18M6 15v-4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v4" />
          <path d="M14 15v-3a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3" />
        </svg>
      );

    case "pharmacy":
      return (
        <svg {...common}>
          <path d="M10 3h4m-3 0v5m-5 3h12" />
          <rect x="5" y="8" width="14" height="13" rx="2" />
          <path d="M12 12v6m-3-3h6" />
        </svg>
      );

    case "icu":
      return (
        <svg {...common}>
          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.9-8.6a5.5 5.5 0 0 0-.1-7.8Z" />
          <path d="M3 12h5l2-3 3 6 2-3h5" />
        </svg>
      );

    case "ambulance":
      return (
        <svg {...common}>
          <path d="M3 7h11v11H3zM14 11h4l3 4v3h-7z" />
          <circle cx="7" cy="19" r="2" />
          <circle cx="18" cy="19" r="2" />
          <path d="M8 10v5m-2.5-2.5h5" />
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

export default function FacilitiesPage() {
  return (
    <main className="min-h-screen bg-[#F7FAFC]">

      {/* HERO SECTION */}
      <section className="bg-[#124B7A] px-5 py-20 text-center sm:py-24">
        <div className="mx-auto max-w-4xl">

          <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-[#20A464]">
            Apex Hospital
          </p>

          <h1 className="text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            Hospital Facilities
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-200 sm:text-lg">
            Modern healthcare infrastructure focused on patient
            comfort, safety and care.
          </p>

        </div>
      </section>

      {/* FACILITIES SECTION */}
      <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-7xl">

          {/* SECTION HEADING */}
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#20A464]">
              Hospital Infrastructure
            </p>

            <h2 className="text-3xl font-bold text-[#124B7A] sm:text-4xl">
              Our Facilities and Services
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-gray-600">
              Supporting healthcare services designed around
              patient comfort and medical needs.
            </p>
          </div>

          {/* FACILITY CARDS */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {facilities.map((facility) => (
              <article
                key={facility.id}
                className="group flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#20A464]/40 hover:shadow-md"
              >

                {/* FACILITY ICON */}
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#E4F4EC] text-[#20A464] transition-colors duration-300 group-hover:bg-[#20A464] group-hover:text-white">
                  <FacilityIcon name={facility.icon} />
                </div>

                {/* FACILITY DETAILS */}
                <h3 className="text-lg font-bold text-[#124B7A]">
                  {facility.name}
                </h3>

                <p className="mt-3 flex-grow text-sm leading-7 text-gray-600">
                  {facility.description}
                </p>

                {/* CARD FOOTER */}
                <div className="mt-5 border-t border-gray-100 pt-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#20A464] transition hover:text-[#124B7A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#20A464] focus-visible:ring-offset-2"
                  >
                    Contact Us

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

      {/* EMERGENCY CONTACT SECTION */}
      <section className="bg-white px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-5xl rounded-2xl bg-[#124B7A] px-6 py-12 text-center sm:px-12 sm:py-16">

          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-white">
            <svg
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3 3 7v5c0 5 4 8 9 9 5-1 9-4 9-9V7l-9-4Z" />
              <path d="M12 8v8m-4-4h8" />
            </svg>
          </div>

          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-[#20A464]">
            Emergency Assistance
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Need Medical Assistance?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-gray-200">
            For emergency assistance and hospital enquiries,
            contact Apex Hospital directly.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">

            <a
              href="tel:+918447772830"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#20A464] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#188653] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#124B7A] sm:w-auto"
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.19 18a19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.09 3.18 2 2 0 0 1 4.08 1h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.06 8.94a16 16 0 0 0 6 6l1.31-1.27a2 2 0 0 1 2.11-.45c.9.35 1.84.58 2.8.7A2 2 0 0 1 22 16.92Z" />
              </svg>
              Call Now: +91 84477 72830
            </a>

            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center rounded-lg border border-white px-8 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-[#124B7A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto"
            >
              Contact Hospital
            </Link>

          </div>
        </div>
      </section>

    </main>
  );
}
