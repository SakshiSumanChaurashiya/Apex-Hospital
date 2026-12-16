
import Link from "next/link";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Doctors", href: "/doctors" },
  { name: "Specialities", href: "/specialities" },
  { name: "Facilities", href: "/facilities" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  return (
    <header className="bg-white shadow-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5">

        <Link href="/" className="text-2xl font-bold text-[#124B7A]">
          Apex Hospital
        </Link>

        <nav className="flex flex-wrap items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="font-semibold text-[#124B7A] transition hover:text-[#20A464]"
            >
              {link.name}
            </Link>
          ))}
        </nav>

      </div>
    </header>
  );
}
