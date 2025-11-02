import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Database, Palette, Users, CheckCircle2, TrendingUp } from "lucide-react";

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const technicalSkills = [
    { name: "C++", icon: Code2 },
    { name: "SQL", icon: Database },
    { name: "JavaScript", icon: Code2 },
    { name: "Java", icon: Code2 },
    { name: "React", icon: Palette },
    { name: "Tailwind CSS", icon: Palette },
    { name: "Oracle Database", icon: Database },
    { name: "Excel Visualizations", icon: TrendingUp },
  ];

  const softSkills = [
    { name: "Communication", icon: Users },
    { name: "Project Management", icon: CheckCircle2 },
    { name: "Team Collaboration", icon: Users },
    { name: "Problem Solving", icon: TrendingUp },
  ];

  const SkillCard = ({ skill, index, delay }: { skill: any; index: number; delay: number }) => {
    const Icon = skill.icon;
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.4, delay: delay + index * 0.1 }}
        className="bg-gradient-card rounded-xl p-6 shadow-md hover-lift flex items-center space-x-4"
      >
        <div className="bg-accent/10 p-3 rounded-lg">
          <Icon className="w-6 h-6 text-accent" />
        </div>
        <span className="text-lg font-medium text-foreground">{skill.name}</span>
      </motion.div>
    );
  };

  return (
    <section id="skills" className="section-padding bg-secondary/30" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">Skills & Expertise</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-2xl font-bold mb-6 text-primary"
            >
              Technical Skills
            </motion.h3>
            <div className="grid gap-4">
              {technicalSkills.map((skill, index) => (
                <SkillCard key={skill.name} skill={skill} index={index} delay={0.3} />
              ))}
            </div>
          </div>

          <div>
            <motion.h3
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-2xl font-bold mb-6 text-primary"
            >
              Soft Skills
            </motion.h3>
            <div className="grid gap-4">
              {softSkills.map((skill, index) => (
                <SkillCard key={skill.name} skill={skill} index={index} delay={0.3} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
