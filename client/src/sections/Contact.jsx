import SectionHeader from "../components/SectionHeader";
import ContactForm from "../components/ContactForm";

const Contact = () => {
  return (
    <div className="space-y-6">
      <SectionHeader
        title="Contact"
        subtitle="Feel free to reach out for opportunities, collaborations, or just a quick tech chat."
      />

      <div className="section-container grid md:grid-cols-[1.2fr,1fr] gap-6">
        <ContactForm />

        <div className="space-y-4 text-sm text-slate-300">
          <div className="glass-card p-5 space-y-2">
            <h3 className="text-sm font-semibold text-slate-100 mb-2">
              Direct Contact
            </h3>
            <ul className="list-disc list-outside pl-5 space-y-2 text-sm">
              <li>
                <span className="text-slate-300">Email:</span>
                <a
                  href="mailto:udaykumarbisone@gmail.com"
                  className="text-accent hover:underline ml-1"
                >
                  udaykumarbisone@gmail.com
                </a>
              </li>

              <li>
                <span className="text-slate-300">LinkedIn:</span>
                <a
                  href="https://www.linkedin.com/in/uday-kumar-bisone-95aa21259/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-accent hover:underline ml-1"
                >
                  linkedin.com/in/uday-kumar-bisone
                </a>
              </li>

              <li>
                <span className="text-slate-300">GitHub:</span>
                <a
                  href="https://github.com/Udaybisone"
                  target="_blank"
                  rel="noreferrer"
                  className="text-accent hover:underline ml-1"
                >
                  github.com/Udaybisone
                </a>
              </li>
            </ul>
          </div>

          <div className="glass-card p-5 space-y-2 text-xs text-slate-400">
            <p>
              I usually respond within 24-48 hours. If you're reaching out
              regarding an internship or project opportunity, feel free to share
              a brief description and timeline.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
