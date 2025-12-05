import SectionHeader from "../components/SectionHeader";
import { achievements } from "../data/achievements";

const Achievements = () => {
  return (
    <div className="space-y-6">
      <SectionHeader
        title="Achievements & Certifications"
        subtitle="Hackathons, coding competitions, and online certifications."
      />

      <div className="section-container grid md:grid-cols-2 gap-5">
        {achievements.map((item, idx) => (
          <div key={idx} className="glass-card p-5 space-y-2 text-sm">
            <h3 className="font-semibold text-slate-100 text-sm">
              {item.title}
            </h3>
            <p className="text-slate-300 text-xs">{item.description}</p>
            {item.link && (
              <a
                href={item.link}
                target="_blank"
                rel="noreferrer"
                className="inline-block text-xs text-accent hover:underline"
              >
                View Profile / Certificate
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Achievements;
