import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding bg-background" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">About Me</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-gradient-card rounded-2xl p-8 md:p-12 shadow-lg"
        >
          <p className="text-lg md:text-xl leading-relaxed text-foreground/90">
            I'm a <span className="font-semibold text-accent">Computer Science student</span> at the{" "}
            <span className="font-semibold">British University in Egypt (BUE)</span>, majoring in Information Systems. 
            I'm passionate about bridging software and data through{" "}
            <span className="font-semibold text-primary">clean database design</span>,{" "}
            <span className="font-semibold text-primary">SQL efficiency</span>, and{" "}
            <span className="font-semibold text-primary">full-stack solutions</span>. 
            With hands-on experience in ERP systems and analytics, I bring a{" "}
            <span className="font-semibold">data-driven mindset</span> to every project I tackle.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
