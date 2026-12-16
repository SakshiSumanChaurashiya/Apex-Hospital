
import Image from "next/image";
import Link from "next/link";

type IconName = "target" | "eye" | "heart" | "award" | "shield" | "user";

function Icon({ name }: { name: IconName }) {
  const common = {
    width: 28,
    height: 28,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  return (
    <svg {...common}>
      {name === "target" && (
        <>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1.5" />
        </>
      )}

      {name === "eye" && (
        <>
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
          <circle cx="12" cy="12" r="3" />
        </>
      )}

      {name === "heart" && (
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
      )}

      {name === "award" && (
        <>
          <circle cx="12" cy="8" r="6" />
          <path d="m8.2 13-1 8 4.8-2.5 4.8 2.5-1-8" />
          <path d="m10 8 1.3 1.3L14 6.5" />
        </>
      )}

      {name === "shield" && (
        <>
          <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
          <path d="m9 12 2 2 4-4" />
        </>
      )}

      {name === "user" && (
        <>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
        </>
      )}
    </svg>
  );
}

const values = [
  {
    title: "Compassion",
    description:
      "Treating every patient with kindness, empathy and respect.",
    icon: "heart" as const,
  },
  {
    title: "Excellence",
    description:
      "Maintaining high standards in healthcare and medical services.",
    icon: "award" as const,
  },
  {
    title: "Integrity",
    description:
      "Building trust through honesty, transparency and responsibility.",
    icon: "shield" as const,
  },
  {
    title: "Patient First",
    description:
      "Putting patient needs, safety and comfort at the center of care.",
    icon: "user" as const,
  },
];

export default function AboutPage() {
  return (
    <main className="w-full overflow-hidden bg-[#F7FAFC] text-[#124B7A]">

      {/* HERO SECTION */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

          <div className="mb-8 text-sm text-gray-500">
            <Link href="/" className="transition-colors hover:text-[#20A464]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="font-medium text-[#124B7A]">
              About Us
            </span>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

            <div>
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-[#20A464]">
                About Apex Hospital
              </p>

              <h1 className="max-w-xl text-4xl font-bold leading-tight text-[#124B7A] sm:text-5xl lg:text-[52px]">
                Dedicated to Your Health,
                <span className="block">
                  Committed to Your Care.
                </span>
              </h1>

              <p className="mt-6 max-w-lg text-base leading-8 text-gray-600">
                At Apex Hospital, we believe that every patient deserves
                compassionate care, trusted medical expertise and a
                comfortable healthcare experience.
              </p>

              <Link
                href="/appointment"
                className="mt-8 inline-flex items-center justify-center rounded-lg bg-[#20A464] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors duration-300 hover:bg-[#188653] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#20A464] focus-visible:ring-offset-2"
              >
                Book an Appointment
              </Link>
            </div>

            <div className="relative h-[300px] overflow-hidden rounded-2xl border border-gray-100 shadow-lg sm:h-[400px] lg:h-[450px]">
              <Image
  src="/images/hospital-reception.jpg"
  alt="Apex Hospital Reception"
  fill
  priority
  sizes="(max-width: 1024px) 100vw, 50vw"
  className="object-cover"
/>
            </div>

          </div>
        </div>
      </section>

      {/* WHO WE ARE SECTION */}
      <section className="bg-[#F7FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

          <div className="mx-auto max-w-3xl text-center">

            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#20A464]">
              Who We Are
            </p>

            <h2 className="text-3xl font-bold text-[#124B7A] sm:text-4xl">
              Healthcare Built Around People
            </h2>

            <p className="mt-6 text-base leading-8 text-gray-600">
              Apex Hospital is committed to delivering quality healthcare
              through professional medical services, modern facilities
              and a patient-first approach.
            </p>

            <p className="mt-4 text-base leading-8 text-gray-600">
              Our focus is to create a safe, welcoming and supportive
              environment where patients and their families feel
              confident throughout their healthcare journey.
            </p>

            <div className="mx-auto mt-8 h-1 w-20 rounded-full bg-[#20A464]" />

          </div>
        </div>
      </section>

      {/* MISSION AND VISION SECTION */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

          <div className="mb-12 text-center">

            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#20A464]">
              Our Purpose
            </p>

            <h2 className="text-3xl font-bold text-[#124B7A] sm:text-4xl">
              Our Mission & Vision
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-gray-600">
              Everything we do is guided by our commitment to
              improving lives through quality healthcare.
            </p>

          </div>

          <div className="mx-auto grid max-w-5xl gap-7 md:grid-cols-2">

            {/* MISSION CARD */}
            <div className="rounded-2xl border border-gray-100 bg-[#F7FAFC] p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-10">

              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#E4F4EC] text-[#20A464]">
                <Icon name="target" />
              </div>

              <h3 className="text-2xl font-bold text-[#124B7A]">
                Our Mission
              </h3>

              <p className="mt-5 text-base leading-8 text-gray-600">
                To provide accessible, reliable and patient-focused
                healthcare in a safe and compassionate environment,
                ensuring dignity and respect for every individual.
              </p>

            </div>

            {/* VISION CARD */}
            <div className="rounded-2xl border border-gray-100 bg-[#F7FAFC] p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-10">

              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#E4F4EC] text-[#20A464]">
                <Icon name="eye" />
              </div>

              <h3 className="text-2xl font-bold text-[#124B7A]">
                Our Vision
              </h3>

              <p className="mt-5 text-base leading-8 text-gray-600">
                To become a trusted healthcare destination recognized
                for medical excellence, innovation, patient safety
                and continuous improvement.
              </p>

            </div>

          </div>
        </div>
      </section>

      {/* CORE VALUES SECTION */}
      <section className="bg-[#F7FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

          <div className="mb-12 text-center">

            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#20A464]">
              What We Believe In
            </p>

            <h2 className="text-3xl font-bold text-[#124B7A] sm:text-4xl">
              Our Core Values
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-gray-600">
              Our values guide the way we approach healthcare
              and patient relationships.
            </p>

          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {values.map((value) => (
              <div
                key={value.title}
                className="group rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#20A464]/40 hover:shadow-md"
              >

                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E4F4EC] text-[#20A464] transition-colors duration-300 group-hover:bg-[#20A464] group-hover:text-white">
                  <Icon name={value.icon} />
                </div>

                <h3 className="text-xl font-bold text-[#124B7A]">
                  {value.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-600">
                  {value.description}
                </p>

                <div className="mt-6 h-1 w-12 rounded-full bg-[#20A464]" />

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* APPOINTMENT CTA SECTION */}
      <section className="bg-[#124B7A] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">

          <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-[#20A464]">
            Your Health Matters
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Your Health Is Our Priority
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-200">
            We are here to support you with compassionate care
            and a commitment to better health.
          </p>

          <Link
            href="/appointment"
            className="mt-8 inline-flex items-center justify-center rounded-lg bg-[#20A464] px-8 py-4 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#188653] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#124B7A]"
          >
            Book an Appointment
          </Link>

        </div>
      </section>

    </main>
  );
}
