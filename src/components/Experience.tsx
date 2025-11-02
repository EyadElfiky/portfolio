import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Calendar, ExternalLink } from "lucide-react";

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const experiences = [
    {
      title: "Full-Stack Developer Intern",
      company: "Madkour Group",
      period: "Jul 2025 – Present",
      description: "Working on Examify, a centralized employee course and exam platform. Responsible for database design, SQL optimization, API development, and UI implementation.",
      skills: ["SQL", "React", "Database Design", "API Development"],
      href: "https://www.linkedin.com/in/eyad-elfiky-608556308/edit/forms/position/2682459714/?profileFormEntryPoint=PROFILE_SECTION", // Add your company/experience URL here
    },
    {
      title: "ERP Systems Intern",
      company: "Petrojet",
      period: "Summer 2024",
      description: "Supported ERP system customization and database workflows, gaining hands-on experience with enterprise resource planning systems.",
      skills: ["ERP Systems", "Database Management", "Business Processes"],
      href: "https://www.linkedin.com/in/eyad-elfiky-608556308/edit/forms/position/2636467227/?profileFormEntryPoint=PROFILE_SECTION", // Add your company/experience URL here
    },
  ];

  return (
    <section id="experience" className="section-padding bg-background" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">Experience</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="relative">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-accent/30 -translate-x-1/2"></div>

          {experiences.map((exp, index) => {
            const handleClick = () => {
              if (exp.href && exp.href !== "#") {
                window.open(exp.href, "_blank", "noopener,noreferrer");
              }
            };

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative mb-12 md:mb-16 ${
                  index % 2 === 0 ? "md:pr-1/2 md:text-right" : "md:pl-1/2 md:ml-auto md:text-left"
                }`}
              >
                <div className="md:w-1/2 md:px-8">
                  <div
                    className={`bg-gradient-card rounded-2xl p-8 shadow-lg hover-lift group ${
                      exp.href && exp.href !== "#" ? "cursor-pointer" : ""
                    }`}
                    onClick={handleClick}
                    role={exp.href && exp.href !== "#" ? "button" : undefined}
                    tabIndex={exp.href && exp.href !== "#" ? 0 : undefined}
                    onKeyDown={(e) => {
                      if ((e.key === "Enter" || e.key === " ") && exp.href && exp.href !== "#") {
                        e.preventDefault();
                        handleClick();
                      }
                    }}
                  >
                    <div className="flex items-center mb-4 md:justify-end">
                      <div className="bg-accent/10 p-3 rounded-lg">
                        <Briefcase className="w-6 h-6 text-accent" />
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-2 text-primary group-hover:text-accent transition-colors flex items-center gap-2">
                      {index % 2 === 0 && exp.href && exp.href !== "#" && (
                        <ExternalLink className="w-5 h-5 text-accent opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                      )}
                      <span>{exp.title}</span>
                      {index % 2 !== 0 && exp.href && exp.href !== "#" && (
                        <ExternalLink className="w-5 h-5 text-accent opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                      )}
                    </h3>
                    <h4 className="text-xl font-semibold mb-3 text-accent">{exp.company}</h4>
                    
                    <div className="flex items-center mb-4 text-muted-foreground">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span>{exp.period}</span>
                    </div>
                    
                    <p className="text-foreground/80 mb-4 leading-relaxed">{exp.description}</p>
                    
                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="hidden md:block absolute top-8 left-1/2 w-4 h-4 bg-accent rounded-full -translate-x-1/2 border-4 border-background"></div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
