"use client";

import Image from "next/image";

export default function Projects() {
  const projects = [
    {
      title: "MiniTasky – Task Management Application",
      description:
        "A task management application that allows users to create, assign, and track tasks with due dates and priority levels.",
      tech: ["Angular", "Laravel", "MongoDB"],
      focus: "Task Management",
      image: "/minitasky-icon.png",
      nav: "https://mini-task-project-frontend.vercel.app",
    },
    {
      title: "IT Asset Visualization Web Application",
      description:
        "A web platform for managing company IT assets including laptops, computers, and electronic devices. Allows asset ownership tracking, asset transfer system, and admin approval workflow.",
      tech: ["Next.js", "Flask", "PostgreSQL"],
      company: "DENSO Internship",
      image: "/it-asset-management.jpg",
    },
    {
      title: "AI Car Detection",
      description:
        "Image recognition system that classifies car brands (Toyota, Mitsubishi, Honda, Benz, Isuzu, Mazda, MG, Nissan). Trained YOLOv8 for object detection using car exterior images.",
      tech: ["Python", "YOLOv8", "OpenCV", "PyTorch"],
      focus: "Smart parking / Traffic systems",
      image: "/cardetection.png",
    },
    {
      title: "Smart Plug – IoT Mobile Application",
      description:
        "Mobile app to control smart plugs. Features include remote on/off, electricity usage monitoring, and scheduling via smartphone.",
      tech: ["React Native", "Node.js", "MySQL"],
      focus: "IoT Control",
      image: "/smart-plug-project.png",
    },
    {
      title: "Trader Web Application",
      description:
        "Marketplace/escrow-like trading web app with deposit system, QR code payment, slip verification via slip2go, admin reporting dashboard, and withdrawal system.",
      tech: ["Next.js", "Nest.js", "PostgreSQL"],
      focus: "E-commerce Platform",
      image: "/trader-web-app.png",
    },
  ];

  return (
    <section id="projects" className="py-20 px-12 border-b border-border">
      <h3 className="text-3xl font-semibold text-foreground mb-12 animate-slideUp">
        Projects
      </h3>
      <div className="max-w-4xl space-y-8">
        {projects.map((project, idx) => (
          <div
            key={project.title}
            className="group rounded-2xl overflow-hidden bg-card border border-border transition-all duration-500 hover:shadow-lg hover:border-primary/30 animate-slideUp hover-glow"
            style={{ animationDelay: `${idx * 0.1}s` }}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
              {/* Image Section */}
              <div className="md:col-span-1 flex items-center justify-center bg-secondary rounded-xl overflow-hidden">
                <div className="relative w-full aspect-square">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              {/* Content Section */}
              <div className="md:col-span-2 flex flex-col justify-between">
                <div>
                  <h4 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-foreground text-base leading-relaxed mb-4 opacity-90">
                    {project.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-xs font-500"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm text-primary font-500">
                    {project.company || project.focus}
                  </p>
                  {project.nav && (
                    <a
                      href={project.nav}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-block"
                    >
                      <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-500 hover:opacity-90 transition-opacity">
                        View Demo Project
                      </button>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
