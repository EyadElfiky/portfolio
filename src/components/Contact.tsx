import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, Linkedin, Github } from "lucide-react";

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "eflikyeyad@gmail.com",
      href: "mailto:eflikyeyad@gmail.com",
      color: "from-red-500 to-orange-500",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "01011098358",
      href: "tel:01011098358",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Connect on LinkedIn",
      href: "https://www.linkedin.com/in/eyad-elfiky-608556308/",
      color: "from-blue-600 to-blue-400",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "View GitHub Profile",
      href: "https://github.com/EyadElfiky/",
      color: "from-gray-700 to-gray-500",
    },
  ];

  return (
    <section id="contact" className="section-padding bg-secondary/30" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">Get In Touch</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
          <p className="text-xl text-foreground/80 mt-6 max-w-2xl mx-auto">
            I'm always open to discussing new projects, opportunities, or collaborations. Feel free to reach out!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {contactInfo.map((contact, index) => {
            const Icon = contact.icon;
            return (
              <motion.a
                key={contact.label}
                href={contact.href}
                target={contact.label === "LinkedIn" || contact.label === "GitHub" ? "_blank" : undefined}
                rel={contact.label === "LinkedIn" || contact.label === "GitHub" ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-gradient-card rounded-2xl p-8 shadow-lg hover-lift relative overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${contact.color} opacity-10 rounded-bl-full transition-all duration-300 group-hover:scale-150`}></div>
                
                <div className="relative z-10 flex items-start space-x-6">
                  <div className={`flex-shrink-0 p-4 rounded-xl bg-gradient-to-br ${contact.color}`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  
                  <div className="flex-grow">
                    <h3 className="text-xl font-bold mb-2 text-primary group-hover:text-accent transition-colors">
                      {contact.label}
                    </h3>
                    <p className="text-foreground/80 break-all">{contact.value}</p>
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Contact;
