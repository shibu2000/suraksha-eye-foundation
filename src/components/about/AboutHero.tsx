import { motion } from 'framer-motion';

const AboutHero = () => {
  return (
    <section className="pt-24 pb-12 bg-cyan-700 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h1 
            className="text-4xl md:text-5xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            About Suraksha Eye Foundation
          </motion.h1>
          <motion.p 
            className="text-lg text-cyan-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Our mission is to eliminate preventable blindness by providing
            quality eye care to everyone, especially those who cannot afford it.
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;