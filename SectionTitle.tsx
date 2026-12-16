type SectionTitleProps = {
  title: string;
  subtitle: string;
};

const SectionTitle = ({
  title,
  subtitle,
}: SectionTitleProps) => {
  return (
    <div className="text-center mb-12">

      <h2 className="text-3xl md:text-4xl font-bold text-[#124B7A] mb-4">
        {title}
      </h2>

      <p className="text-[#475569] max-w-2xl mx-auto leading-7">
        {subtitle}
      </p>

    </div>
  );
};

export default SectionTitle;
