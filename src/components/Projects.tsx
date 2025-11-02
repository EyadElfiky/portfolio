import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Database, Code, Cpu, Music, Gamepad2, BookOpen } from "lucide-react";

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      title: "Examify",
      description: "Full-stack employee learning platform with centralized course and exam management. Features comprehensive database design, SQL optimization, and modern React UI.",
      icon: BookOpen,
      tech: ["SQL", "React", "Database Design", "API Development"],
      color: "from-blue-500 to-cyan-500",
      href: "https://github.com/EyadElfiky/examination-system-frontend",
    },
    {
      title: "MIS Database System",
      description: "Oracle-based reporting schema designed for management information systems with optimized query performance and data integrity.",
      icon: Database,
      tech: ["Oracle", "SQL", "Data Modeling"],
      color: "from-purple-500 to-pink-500",
      href: "#", // Add your project URL here
    },
    {
      title: "Library Management System",
      description: "Java GUI application for managing library operations including book cataloging, member management, and borrowing workflows.",
      icon: Code,
      tech: ["Java", "Swing", "Database"],
      color: "from-green-500 to-teal-500",
      href: "#", // Add your project URL here
    },
    {
      title: "Mini Car Wash Simulation",
      description: "Embedded system simulation modeling car wash operations with real-time process management and queue optimization.",
      icon: Cpu,
      tech: ["Embedded Systems", "C++", "Simulation"],
      color: "from-orange-500 to-red-500",
      href: "#", // Add your project URL here
    },
    {
      title: "Music Website",
      description: "Modern music streaming interface built with responsive design principles and smooth animations using Tailwind CSS.",
      icon: Music,
      tech: ["HTML", "CSS", "Tailwind", "JSX"],
      color: "from-indigo-500 to-purple-500",
      href: "#", // Add your project URL here
    },
    {
      title: "Automated AI Game Player",
      description: "AI-powered game player using backtracking algorithms to solve complex game scenarios with optimal decision-making.",
      icon: Gamepad2,
      tech: ["Python", "AI", "Algorithms"],
      color: "from-yellow-500 to-orange-500",
      href: "#", // Add your project URL here
    },
  ];

  return (
    <section id="projects" className="section-padding bg-secondary/30" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">Featured Projects</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            const handleClick = () => {
              if (project.href && project.href !== "#") {
                window.open(project.href, "_blank", "noopener,noreferrer");
              }
            };
            
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`group relative bg-gradient-card rounded-2xl p-8 shadow-lg hover-lift overflow-hidden ${
                  project.href && project.href !== "#" ? "cursor-pointer" : ""
                }`}
                onClick={handleClick}
                role={project.href && project.href !== "#" ? "button" : undefined}
                tabIndex={project.href && project.href !== "#" ? 0 : undefined}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && project.href && project.href !== "#") {
                    e.preventDefault();
                    handleClick();
                  }
                }}
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${project.color} opacity-10 rounded-bl-full transition-all duration-300 group-hover:scale-150`}></div>
                
                <div className="relative z-10">
                  <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${project.color} mb-6`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-3 text-primary group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-foreground/80 mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-muted text-foreground rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center text-accent font-semibold group-hover:gap-2 transition-all">
                    Learn More
                    <ExternalLink className="w-4 h-4 ml-1 group-hover:ml-0 transition-all" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
