import SectionHeader from "../components/SectionHeader";
import { skills } from "../data/skills";

const Skills = () => {
  return (
    <div className="space-y-6">
      <SectionHeader
        title="Skills"
        subtitle="Technologies I actively use and feel confident working with."
      />

      <div className="section-container grid md:grid-cols-2 gap-5">
        {skills.map((group) => (
          <div key={group.category} className="glass-card p-5">
            <h3 className="text-sm font-semibold mb-3">{group.category}</h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item.name}
                  className="text-xs px-3 py-1 rounded-full bg-slate-900/80 border border-slate-700 text-slate-100"
                >
                  {item.name}
                  {/* <span className="text-slate-400"> • {item.level}</span> */}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
