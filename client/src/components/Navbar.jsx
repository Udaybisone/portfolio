const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "achievements", label: "Achievements" },
  { id: "blog", label: "Blog" },
  { id: "contact", label: "Contact" }
];

const Navbar = () => {
  const handleScroll = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
      <nav className="section-container flex items-center justify-between py-3">
        <div
          className="font-semibold tracking-tight text-2xl cursor-pointer"
          onClick={() => handleScroll("home")}
        >
          <span className="text-accent"></span>
          Uday&nbsp;Kumar&nbsp;Bisone
          <span className="text-accent"></span>
        </div>

        <ul className="hidden md:flex items-center gap-6 text-md">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => handleScroll(item.id)}
                className="text-slate-300 hover:text-accent transition-colors"
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile - simple menu, no full drawer to keep it minimal */}
        <select
          className="md:hidden bg-slate-900 border border-slate-700 rounded-md text-sm px-2 py-1"
          onChange={(e) => {
            const value = e.target.value;
            if (value) handleScroll(value);
          }}
          defaultValue=""
        >
          <option value="" disabled>
            Menu
          </option>
          {navItems.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
      </nav>
    </header>
  );
};

export default Navbar;
