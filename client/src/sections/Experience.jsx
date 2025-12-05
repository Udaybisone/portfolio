import SectionHeader from "../components/SectionHeader";
import { experience } from "../data/experience";
import TimelineItem from "../components/TimelineItem";

const Experience = () => {
  return (
    <div className="space-y-6">
      <SectionHeader
        title="Experience & Internships"
        subtitle="Work experience, internships, and relevant volunteer work."
      />

      <div className="section-container border-l border-slate-700/80 pl-2 md:pl-4">
        {experience.map((item, idx) => (
          <TimelineItem key={idx} item={item} />
        ))}
      </div>
    </div>
  );
};

export default Experience;
