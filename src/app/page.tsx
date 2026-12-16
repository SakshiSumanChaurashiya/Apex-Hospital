
import Image from "next/image";
import Link from "next/link";
import AppointmentForm from "./appointment/AppointmentForm";

const doctors = [
  { name: "Dr. Shahbar Saifi", speciality: "Pediatrics & Neonatology", qualification: "MBBS, DCH • Fellowship in Neonatology" },
  { name: "Dr. Imrana Akhtar", speciality: "OBS & Gynecology", qualification: "MBBS, MS (OBS & Gynecology)" },
  { name: "Dr. Sakil Ahmed", speciality: "General Physician", qualification: "MBBS, FFM, FDM" },
  { name: "Dr. Nabab Khan", speciality: "Senior RMO", qualification: "BAMS" },
  { name: "Dr. Rashmi", speciality: "OBS & Gynecology", qualification: "MBBS, MS (OBS & Gynecology)" },
  { name: "Dr. Iram Habeeb", speciality: "OBS & Gynae / Senior RMO", qualification: "BUMS, MD (OBS & Gynae)" },
  { name: "Dr. Viqar", speciality: "General & Laparoscopic Surgery", qualification: "MBBS, MS" },
  { name: "Dr. Iqra Saifi", speciality: "OBS & Gynae / RMO", qualification: "BUMS" },
  { name: "Dr. Asma Baseer", speciality: "OBS & Gynecology", qualification: "MBBS, MS (OBS & Gynecology)" },
  { name: "Dr. Reetu", speciality: "OBS & Gynecology", qualification: "MBBS, MS (OBS & Gynecology)" },
  { name: "Dr. Danish Hussain", speciality: "Urology & Surgery", qualification: "MBBS, MS" },
  { name: "Dr. Istikhar Ahmed", speciality: "Gastroenterology", qualification: "MBBS, MS" },
  { name: "Dr. Zameer", speciality: "Anesthesia & Critical Care", qualification: "MBBS, MD" },
  { name: "Dr. Nadeem", speciality: "Orthopedic Surgery", qualification: "MBBS, MS" },
  { name: "Dr. Sameena Asfaq", speciality: "Cardiology", qualification: "MBBS, MD" },
  { name: "Dr. Nida", speciality: "OBS & Gynecology", qualification: "MBBS, MS" },
  { name: "Dr. Abdul Qadir", speciality: "Ophthalmology", qualification: "MBBS, DOMS" },
  { name: "Dr. Naeem Ahmad Siddiqui", speciality: "ENT", qualification: "MBBS, DNB" },
];

const specialities = [
  { name: "Pediatrics & Child Care", description: "Dedicated care for infants, children and adolescents.", icon: "child" },
  { name: "Cardiology", description: "Heart care and cardiac consultations.", icon: "heart" },
  { name: "Orthopedics", description: "Bone, joint and spine healthcare.", icon: "bone" },
  { name: "Neurology", description: "Care for brain and nervous system conditions.", icon: "brain" },
  { name: "General Medicine", description: "Medical consultations and general healthcare.", icon: "medical" },
  { name: "Ophthalmology", description: "Eye care and vision-related services.", icon: "eye" },
  { name: "Dentistry", description: "Dental health and oral care services.", icon: "tooth" },
  { name: "Pathology & Lab", description: "Laboratory testing and diagnostic services.", icon: "lab" },
];

const facilities = [
  "Pharmacy On-Site",
  "Emergency 24×7",
  "Child Care Unit",
  "Advanced Diagnostics",
  "ICU & Rooms",
];

const testimonials = [
  {
    review: "My child had a high fever and the pediatrics team at APEX HOSPITAL responded immediately. The doctors were calm and caring.",
    name: "Meena Agarwal",
    relation: "Mother of a young patient",
  },
  {
    review: "The orthopedic team and post-treatment care were very supportive and professional.",
    name: "Ramesh Chandra",
    relation: "Orthopedic patient",
  },
  {
    review: "From emergency admission to discharge, the hospital experience was smooth and professional.",
    name: "Sanjay Mehta",
    relation: "Emergency department patient",
  },
];

function Icon({ name, size = 28 }: { name: string; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "child":
      return <svg {...common}><circle cx="12" cy="8" r="5" /><path d="M5 21v-2a7 7 0 0 1 14 0v2M9 10h.01M15 10h.01M10 13c1.2 1 2.8 1 4 0" /></svg>;
    case "heart":
      return <svg {...common}><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.9-8.6a5.5 5.5 0 0 0-.1-7.8Z" /><path d="M3 12h5l2-3 3 6 2-3h5" /></svg>;
    case "bone":
      return <svg {...common}><path d="M7 7a3 3 0 1 1-4-4 3 3 0 0 1 4 4Zm10 10a3 3 0 1 1 4 4 3 3 0 0 1-4-4ZM6 6l12 12" /><path d="M17 7a3 3 0 1 0 4-4 3 3 0 0 0-4 4ZM7 17a3 3 0 1 0-4 4 3 3 0 0 0 4-4Z" /></svg>;
    case "brain":
      return <svg {...common}><path d="M12 4a4 4 0 0 0-7 2.7A4 4 0 0 0 4 14a4 4 0 0 0 4 6h4V4Zm0 0a4 4 0 0 1 7 2.7 4 4 0 0 1 1 7.3 4 4 0 0 1-4 6h-4" /><path d="M8 8c2 0 2 2 2 3m-4 3c2-1 4 0 4 2m6-8c-2 0-2 2-2 3m4 3c-2-1-4 0-4 2" /></svg>;
    case "medical":
      return <svg {...common}><rect x="3" y="3" width="18" height="18" rx="5" /><path d="M12 7v10m-5-5h10" /></svg>;
    case "eye":
      return <svg {...common}><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg>;
    case "tooth":
      return <svg {...common}><path d="M12 3c-2-2-8-1-8 5 0 5 3 13 5 13 2 0 1-7 3-7s1 7 3 7c2 0 5-8 5-13 0-6-6-7-8-5Z" /></svg>;
    case "lab":
      return <svg {...common}><path d="M9 3h6m-5 0v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3" /><path d="M7 15h10m-8-3h6" /></svg>;
    case "phone":
      return <svg {...common}><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.19 18a19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.09 3.18 2 2 0 0 1 4.08 1h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.06 8.94a16 16 0 0 0 6 6l1.31-1.27a2 2 0 0 1 2.11-.45c.9.35 1.84.58 2.8.7A2 2 0 0 1 22 16.92Z" /></svg>;
    case "location":
      return <svg {...common}><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>;
    case "clock":
      return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
    case "check":
      return <svg {...common}><path d="m5 12 4 4L19 6" /></svg>;
    default:
      return <svg {...common}><circle cx="12" cy="12" r="9" /></svg>;
  }
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-[#20A464]">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold leading-tight text-[#124B7A] sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-8 text-gray-600">
        {description}
      </p>
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#F7FAFC]">

      {/* EMERGENCY BAR */}
      <div className="bg-[#C62828] px-4 py-3 text-center text-sm font-semibold text-white">
        24×7 Emergency Services
        <span className="mx-2">|</span>
        <a href="tel:+918447772830" className="underline underline-offset-4">
          Call Now: +91 84477 72830
        </a>
      </div>

      {/* CONTACT INFORMATION BAR */}
      <div className="bg-[#124B7A] px-4 py-3 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-xs sm:flex-row sm:text-sm">
          <p className="flex items-center gap-2">
            <Icon name="location" size={16} />
            G87Q+Q75, Shamsul Rd, Khadda Colony, Jaitpur, New Delhi, Delhi 110044
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <span className="flex items-center gap-1"><Icon name="clock" size={15} /> Open 24 Hours</span>
            <a href="mailto:apex2025hospital@gmail.com" className="hover:text-[#20A464]">
              apex2025hospital@gmail.com
            </a>
          </div>
        </div>
      </div>

      {/* HERO SECTION */}
      <section
        className="relative flex min-h-[650px] items-center bg-cover bg-center bg-no-repeat md:min-h-[750px]"
        style={{
          backgroundImage: "url('/images/hospital-reception.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-white/75" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#20A464]/30 bg-white/90 px-4 py-2 text-sm font-semibold text-[#124B7A]">
              <span className="h-2 w-2 rounded-full bg-[#20A464]" />
              Trusted Healthcare in Delhi
            </div>

            <h1 className="text-5xl font-bold leading-tight text-[#124B7A] sm:text-6xl lg:text-7xl">
              Your Health,
              <span className="block">Our Priority</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-gray-700 sm:text-lg">
              APEX HOSPITAL MULTISPECIALITY & CHILD CARE delivers
              world-class multispeciality care with compassion,
              advanced technology, and 24×7 availability.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/appointment"
                className="rounded-lg bg-[#20A464] px-8 py-4 text-center text-sm font-bold text-white shadow-sm transition hover:bg-[#188653] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124B7A] focus-visible:ring-offset-2"
              >
                Book Appointment
              </Link>

              <Link
                href="/specialities"
                className="rounded-lg border-2 border-[#124B7A] bg-white/80 px-8 py-4 text-center text-sm font-bold text-[#124B7A] transition hover:bg-[#124B7A] hover:text-white"
              >
                Explore Services
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-6 text-sm font-semibold text-[#124B7A]">
              <a
                href="https://wa.me/918447772830"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#20A464]"
              >
                <Icon name="phone" size={19} />
                WhatsApp Us
              </a>

              <a
                href="https://www.google.com/maps/search/?api=1&query=G87Q%2BQ75%2C+Shamsul+Rd%2C+Khadda+Colony%2C+Jaitpur%2C+New+Delhi"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#20A464]"
              >
                <Icon name="location" size={19} />
                Our Location
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* STATISTICS */}
      <section className="border-b border-gray-100 bg-white px-5 py-12 sm:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 text-center md:grid-cols-5">
          {[
            ["15+", "Years of Excellence"],
            ["50+", "Specialist Doctors"],
            ["20K+", "Happy Patients"],
            ["24×7", "Emergency Care"],
            ["100%", "Dedicated to You"],
          ].map(([value, label]) => (
            <div key={label}>
              <h3 className="text-3xl font-bold text-[#124B7A] sm:text-4xl">{value}</h3>
              <p className="mt-2 text-sm text-gray-600">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* QUICK FACILITIES */}
      <section className="px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-3">
          {facilities.map((facility) => (
            <div
              key={facility}
              className="flex items-center gap-2 rounded-lg border border-gray-100 bg-white px-5 py-4 text-sm font-semibold text-[#124B7A] shadow-sm"
            >
              <span className="text-[#20A464]"><Icon name="check" size={18} /></span>
              {facility}
            </div>
          ))}
        </div>
      </section>

      {/* SPECIALITIES */}
      <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="What We Treat"
            title="Comprehensive Multispeciality Care"
            description="From routine check-ups to specialist consultations, explore the healthcare departments listed by Apex Hospital."
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {specialities.map((item) => (
              <article
                key={item.name}
                className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#20A464]/40 hover:shadow-md"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#E4F4EC] text-[#20A464] transition-colors group-hover:bg-[#20A464] group-hover:text-white">
                  <Icon name={item.icon} />
                </div>
                <h3 className="text-lg font-bold text-[#124B7A]">{item.name}</h3>
                <p className="mt-3 text-sm leading-7 text-gray-600">{item.description}</p>
                <Link href="/specialities" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#20A464] hover:text-[#124B7A]">
                  Learn More <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link href="/specialities" className="inline-flex rounded-lg border border-[#124B7A] px-7 py-3 font-semibold text-[#124B7A] transition hover:bg-[#124B7A] hover:text-white">
              View All Specialities
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-white px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#20A464]">
              Why Choose Us
            </p>

            <h2 className="text-3xl font-bold leading-tight text-[#124B7A] sm:text-4xl">
              Delhi&apos;s Multispeciality Healthcare
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              We aim to combine medical expertise with compassionate
              care, keeping patient comfort and healthcare needs at
              the centre of our approach.
            </p>

            <div className="mt-8 space-y-6">
              {[
                ["Expert Specialist Doctors", "Medical professionals across different specialities."],
                ["Hospital Facilities", "Facilities mentioned by Apex Hospital for patient care."],
                ["24×7 Emergency & Pharmacy", "Round-the-clock emergency contact and on-site pharmacy information."],
                ["Patient-focused Approach", "A welcoming environment focused on patient needs."],
              ].map(([title, description]) => (
                <div key={title} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E4F4EC] text-[#20A464]">
                    <Icon name="check" size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#124B7A]">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-gray-600">{description}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link href="/about" className="mt-8 inline-flex rounded-lg bg-[#20A464] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#188653]">
              Learn More About Us
            </Link>
          </div>

          <div className="relative min-h-[350px] overflow-hidden rounded-2xl sm:min-h-[470px]">
            <Image
              src="/images/hospital-reception.jpg"
              alt="Apex Hospital reception"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* DOCTORS */}
      <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Our Team"
            title="Meet Our Expert Doctors"
            description="Meet the doctors and specialists listed by Apex Hospital, with their respective qualifications and medical departments."
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {doctors.map((doctor) => (
              <article key={doctor.name} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#20A464]/30 bg-[#E4F4EC] text-xl font-bold text-[#124B7A]">
                  {doctor.name
                    .replace(/^Dr\.?\s*/i, "")
                    .split(/\s+/)
                    .slice(0, 2)
                    .map((part) => part[0])
                    .join("")
                    .toUpperCase()}
                </div>

                <h3 className="text-lg font-bold text-[#124B7A]">{doctor.name}</h3>
                <p className="mt-2 text-sm font-semibold text-[#20A464]">{doctor.speciality}</p>
                <p className="mt-3 text-sm leading-6 text-gray-600">{doctor.qualification}</p>

                <Link href="/doctors" className="mt-5 inline-flex text-sm font-semibold text-[#20A464] hover:text-[#124B7A]">
                  Book Appointment →
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link href="/doctors" className="inline-flex rounded-lg border border-[#124B7A] px-7 py-3 font-semibold text-[#124B7A] transition hover:bg-[#124B7A] hover:text-white">
              View All Doctors
            </Link>
          </div>
        </div>
      </section>

      {/* APPOINTMENT FORM - REUSABLE COMPONENT */}
      <AppointmentForm />

      {/* TESTIMONIALS */}
      <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="What Patients Say"
            title="Real Stories, Real Recoveries"
            description="Patient experiences and feedback are important to us."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <article key={item.name} className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm">
                <div className="mb-5 flex gap-1 text-[#20A464]" aria-label="Five star rating">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8l-6.2 3.2L7 14.2 2 9.3l6.9-1L12 2Z" />
                    </svg>
                  ))}
                </div>

                <p className="text-sm leading-7 text-gray-600">&ldquo;{item.review}&rdquo;</p>

                <div className="mt-6 border-t border-gray-100 pt-5">
                  <h3 className="font-bold text-[#124B7A]">{item.name}</h3>
                  <p className="mt-1 text-xs text-gray-500">{item.relation}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 pb-16 sm:px-8">
        <div className="mx-auto max-w-7xl rounded-2xl bg-[#124B7A] px-6 py-14 text-center sm:px-12">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#20A464]">
            Apex Hospital
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Your Health Deserves the Best Care
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-200">
            Contact our hospital for appointment and healthcare enquiries.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/appointment" className="rounded-lg bg-[#20A464] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#188653]">
              Book Appointment
            </Link>

            <a href="tel:+918447772830" className="rounded-lg border border-white px-8 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#124B7A]">
              Call +91 84477 72830
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}
