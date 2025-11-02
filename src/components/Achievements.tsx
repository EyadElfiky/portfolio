import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Award, BookOpen, Languages, Trophy } from "lucide-react";

const Achievements = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const achievements = [
    {
      title: "IBM Data Engineering & Analysis",
      organization: "IBM & Coursera (DEPI)",
      description: "Comprehensive certification covering data engineering fundamentals and data analysis techniques.",
      icon: Trophy,
      color: "from-blue-600 to-blue-400",
    },
    {
      title: "CompTIA A+ Certification",
      organization: "CompTIA",
      description: "Industry-recognized certification for IT operational roles and technical support fundamentals.",
      icon: Award,
      color: "from-purple-600 to-purple-400",
    },
    {
      title: "German B2 Proficiency",
      organization: "Language Certification",
      description: "Upper-intermediate proficiency in German language, enabling professional communication.",
      icon: Languages,
      color: "from-green-600 to-green-400",
    },
    {
      title: "English C1 Proficiency",
      organization: "Language Certification",
      description: "Advanced proficiency in English language, demonstrating strong academic and professional communication skills.",
      icon: BookOpen,
      color: "from-orange-600 to-orange-400",
    },
  ];

  return (
    <section id="achievements" className="section-padding bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">Achievements & Certifications</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="group bg-gradient-card rounded-2xl p-8 shadow-lg hover-lift relative overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${achievement.color} opacity-5 rounded-bl-full transition-all duration-300 group-hover:scale-125`}></div>
                
                <div className="relative z-10">
                  <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${achievement.color} mb-6`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-2 text-primary">{achievement.title}</h3>
                  <p className="text-accent font-semibold mb-4">{achievement.organization}</p>
                  <p className="text-foreground/80 leading-relaxed">{achievement.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
