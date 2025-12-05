import SectionHeader from "../components/SectionHeader";

const About = () => {
  return (
    <div className="space-y-6">
      <SectionHeader
        title="About Me"
        subtitle="A quick snapshot of who I am, where I am headed, and why I enjoy building software."
      />

      <div className="section-container grid md:grid-cols-2 gap-6">
        <div className="glass-card p-5 text-sm text-slate-300 space-y-3">
          <p>
            I am a{" "}
            <span className="text-slate-100 font-medium">
              B.Tech student at IIIT Bhopal 
            </span>{" "}
            with a strong passion for full-stack development and solving
            real-world problems through software. I enjoy working with
            technologies like{" "}
            <span className="text-slate-100 font-medium">
              React.js, Node.js, Express.js, and PostgreSQL
            </span>{" "}
            to build clean and efficient applications.
          </p>

          <p>
            I have a solid foundation in{" "}
            <span className="text-slate-100 font-medium">
              Data Structures and Algorithms
            </span>
            , which helps me write optimized, maintainable code. I constantly
            explore new tools, development patterns, and system design concepts.
          </p>

          <p>
            My goal is to grow into a{" "}
            <span className="text-slate-100 font-medium">
              software engineer
            </span>{" "}
            who can build scalable products end-to-end, design clean
            architectures, and collaborate effectively within engineering teams.
          </p>
        </div>

        <div className="glass-card p-5 text-sm text-slate-300 space-y-2">
          <h3 className="text-sm font-semibold text-slate-100 mb-2">
            What I enjoy working on
          </h3>
          <ul className="list-disc list-outside pl-5 space-y-1">
            <li>
              Developing full-stack applications with clean and modular designs.
            </li>
            <li>Writing optimized, maintainable, and well-structured code.</li>
            <li>
              Solving complex problems through logical and systematic
              approaches.
            </li>
            <li>
              Exploring new tools, patterns, and improving system design
              thinking.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;
