import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-[#124B7A] text-white pt-12 pb-6">

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Hospital Information */}
        <div>
          <h2 className="text-2xl font-bold mb-4">
            Apex Hospital
          </h2>

          <p className="text-gray-200 leading-7">
            Compassionate Care. Better Health.
            Brighter Future.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">
            Quick Links
          </h3>

          <div className="flex flex-col gap-3 text-gray-200">
            <Link href="/about">About Us</Link>
            <Link href="/doctors">Our Doctors</Link>
            <Link href="/specialities">Specialities</Link>
            <Link href="/facilities">Facilities</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="text-lg font-semibold mb-4">
            Contact Information
          </h3>

          <p className="text-gray-200 mb-3">
            Phone: Add hospital number
          </p>

          <p className="text-gray-200 mb-3">
            Email: Add hospital email
          </p>

          <p className="text-gray-200">
            Address: Add hospital address
          </p>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 mt-10 pt-6 border-t border-white/20 text-center">
        <p className="text-sm text-gray-200">
          © 2026 Apex Hospital. All Rights Reserved.
        </p>
      </div>

    </footer>
  );
};

export default Footer;
