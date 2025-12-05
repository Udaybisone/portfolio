const SectionHeader = ({ title, subtitle }) => {
  return (
    <div className="section-container mb-8">
      <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-2">
        {title}
      </h2>
      {subtitle && (
        <p className="text-sm md:text-base text-slate-400 max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
