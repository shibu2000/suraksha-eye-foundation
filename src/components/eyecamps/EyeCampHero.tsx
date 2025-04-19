import { motion } from 'framer-motion';

const EyeCampHero = () => {
  return (
    <section className="pt-24 pb-16 bg-cyan-700 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h1 
            className="text-4xl md:text-5xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Free Eye Camps
          </motion.h1>
          <motion.p 
            className="text-lg text-cyan-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Our mobile eye camps bring quality eye care directly to rural and underserved communities,
            providing free checkups, treatments, and surgeries to those in need.
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default EyeCampHero;