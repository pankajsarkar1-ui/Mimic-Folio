const experiences = [
  {
    role: "Lead Product Designer",
    company: "Swiggy",
    current: true,
  },
  {
    role: "Senior Product Designer",
    company: "Blinkit",
    link: "#",
  },
  {
    role: "Senior Product Designer",
    company: "Cars24",
    link: "#",
  },
  {
    role: "Product Designer",
    company: "InsuranceDekho",
    link: "#",
  },
  {
    role: "Senior Actuarial Analyst",
    company: "Aon",
  },
];

export default function ExperienceSection() {
  return (
    <section className="py-24 px-6 max-w-3xl mx-auto">
      <h2 className="text-sm uppercase tracking-widest text-muted mb-12">
        Gyms & badges
      </h2>

      <div className="space-y-0">
        {experiences.map((exp, index) => (
          <div
            key={index}
            className="flex items-center justify-between py-5 border-b border-card-border group"
          >
            <div>
              <h3 className="text-lg font-medium text-foreground">
                {exp.role}
              </h3>
              <p className="text-muted text-sm mt-1">{exp.company}</p>
            </div>

            <div className="flex items-center gap-3">
              {exp.current && (
                <span className="text-xs px-3 py-1 rounded-full bg-green-900/30 text-green-400 border border-green-800/50">
                  Current
                </span>
              )}
              {exp.link && (
                <span className="text-sm text-muted group-hover:text-foreground transition-colors cursor-pointer">
                  View Projects →
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
