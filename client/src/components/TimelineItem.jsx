const TimelineItem = ({ item }) => {
  return (
    <div className="relative pl-7 pb-8">
      <span className="absolute left-0 top-1 w-3 h-3 rounded-full bg-accent"></span>
      <div className="glass-card p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
          <h3 className="font-semibold text-sm md:text-base">{item.role || item.degree}</h3>
          <span className="text-xs text-slate-400">{item.period}</span>
        </div>
        <p className="text-xs text-slate-400 mb-1">
          {item.company || item.institution} • {item.location}
        </p>
        {item.details && (
          <ul className="list-disc list-outside pl-5 text-xs text-slate-300 space-y-1">
            {item.details.map((d, i) => (
              <li key={i}>{d}</li>
            ))}
          </ul>
        )}
        {item.coursework && (
          <p className="text-xs text-slate-300 mt-2">
            <span className="font-semibold">Relevant Coursework: </span>
            {item.coursework.join(", ")}
          </p>
        )}
        {item.gpa && (
          <p className="text-xs text-slate-300 mt-1">
            <span className="font-semibold">GPA: </span>
            {item.gpa}
          </p>
        )}
      </div>
    </div>
  );
};

export default TimelineItem;
