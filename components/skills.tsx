export default function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: [
        { name: "JavaScript", slug: "javascript" },
        { name: "Java", slug: "openjdk" },
        { name: "C++", slug: "cplusplus" },
        { name: "Python", slug: "python" },
        { name: "SQL", slug: null },
        { name: "PHP", slug: "php" },
      ],
    },
    {
      title: "Frontend",
      skills: [
        { name: "React", slug: "react" },
        { name: "React Native", slug: "react" },
        { name: "Next.js", slug: "nextdotjs" },
        { name: "Angular", slug: "angular" },
      ],
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js", slug: "nodedotjs" },
        { name: "Express.js", slug: "express" },
        { name: "Nest.js", slug: "nestjs" },
        { name: "Flask", slug: "flask" },
        { name: "Laravel", slug: "laravel" },
        { name: "Java Spring Boot", slug: "springboot" },
      ],
    },
    {
      title: "Databases",
      skills: [
        { name: "PostgreSQL", slug: "postgresql" },
        { name: "MySQL", slug: "mysql" },
        { name: "MongoDB", slug: "mongodb" },
        { name: "SQL Server", slug: "microsoftsqlserver" },
      ],
    },
    {
      title: "Tools",
      skills: [
        { name: "Docker", slug: "docker" },
        { name: "Git", slug: "git" },
        { name: "Git Fork", slug: "git" },
        { name: "Postman", slug: "postman" },
        { name: "YOLO", slug: null },
      ],
    },
  ];

  const SI_BASE = "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/";

  return (
    <section id="skills" className="py-20 px-12 border-b border-border">
      <h3 className="text-3xl font-semibold text-foreground mb-12 animate-slideUp">
        Skills
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-3xl">
        {skillCategories.map((category, idx) => (
          <div
            key={category.title}
            className="animate-slideUp"
            style={{ animationDelay: `${idx * 0.1}s` }}
          >
            <h4 className="text-sm font-semibold text-primary mb-5 uppercase tracking-wide">
              {category.title}
            </h4>
            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill) => (
                <span
                  key={skill.name}
                  className="flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm transition-all duration-300 hover:shadow-sm hover:scale-105 cursor-default"
                >
                  {skill.slug ? (
                    <img
                      src={`${SI_BASE}${skill.slug}.svg`}
                      alt={skill.name}
                      width={16}
                      height={16}
                      className="dark:invert"
                    />
                  ) : null}
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div
        className="mt-12 p-6 bg-card border border-border rounded-2xl max-w-3xl shadow-sm animate-slideUp"
        style={{ animationDelay: "0.4s" }}
      >
        <h4 className="text-sm font-semibold text-primary mb-4 uppercase tracking-wide">
          Soft Skills
        </h4>
        <ul className="space-y-3 text-foreground text-base">
          <li className="flex items-start gap-3">
            <span className="text-primary mt-1">→</span>
            <span>Humble and respectful to others</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-primary mt-1">→</span>
            <span>Good teamwork and collaboration</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-primary mt-1">→</span>
            <span>Responsibility and discipline</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
