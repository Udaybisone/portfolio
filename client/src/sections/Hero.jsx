const Hero = () => {
  return (
    <div className="section-container flex flex-col md:flex-row items-center gap-10 md:gap-16">
      <div className="flex-1 space-y-4">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
          Software Developer
        </p>
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight">
          Hi, I'm <span className="text-accent">Uday Kumar</span>
          <br />I build clean and reliable software.
        </h1>
        <p className="text-sm md:text-base text-slate-300 max-w-xl">
          I'm a college student with a strong focus on{" "}
          <span className="text-slate-100 font-medium">
            full-stack web development and data structures & algorithms
          </span>
          . I love turning ideas into real products that are easy to use and
          maintain.
        </p>

        <div className="flex flex-wrap gap-3 text-sm">
          <a
            href="#projects"
            className="px-5 py-2 rounded-full bg-accent/90 text-slate-900 font-medium hover:bg-accent transition-colors"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-5 py-2 rounded-full border border-slate-700 hover:border-accent/80 hover:text-accent transition-colors"
          >
            Contact Me
          </a>
        </div>
      </div>

      <div className="flex-1 flex justify-center">
        <div
          className="relative w-60 h-60 md:w-72 md:h-72 rounded-3xl bg-white/10 backdrop-blur-lg shadow-lg flex items-center justify-center overflow-hidden cursor-pointer
                  hover:scale-105 transition-transform duration-300
                  animate-float
                  hover:shadow-[0_0_15px_rgba(59,130,246,0.6)] hover:animate-pulse-border"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-accent/30 via-slate-900/70 to-transparent rounded-3xl" />
          <img
            src="/profile_image_uday.jpg"
            alt="Profile"
            className="relative w-52 h-52 md:w-64 md:h-64 rounded-2xl object-cover shadow-md"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
