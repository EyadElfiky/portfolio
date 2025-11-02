import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-muted-foreground">
            © {new Date().getFullYear()} Eyad Ahmed El-Fiky. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Buuilt for my portfolio website , Hope you like it!
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
