import SectionHeader from "../components/SectionHeader";
import { education } from "../data/education";
import TimelineItem from "../components/TimelineItem";

const Education = () => {
  return (
    <div className="space-y-6">
      <SectionHeader
        title="Education"
        subtitle="Academic background and relevant coursework."
      />

      <div className="section-container border-l border-slate-700/80 pl-2 md:pl-4">
        {education.map((item, idx) => (
          <TimelineItem key={idx} item={item} />
        ))}
      </div>
    </div>
  );
};

export default Education;
