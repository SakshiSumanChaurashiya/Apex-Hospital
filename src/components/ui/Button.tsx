import Link from "next/link";

type ButtonProps = {
  text: string;
  href: string;
};

const Button = ({ text, href }: ButtonProps) => {
  return (
    <Link
      href={href}
      className="inline-flex items-center justify-center
      bg-[#20A464] text-white px-6 py-3 rounded-lg
      font-semibold hover:bg-[#188653]
      transition-colors"
    >
      {text}
    </Link>
  );
};

export default Button;
