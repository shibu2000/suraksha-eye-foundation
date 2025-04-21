import { motion } from "framer-motion";

const FounderStory = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <img
              src="https://images.pexels.com/photos/5327656/pexels-photo-5327656.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
              alt="Dr. Akash Gupta, Founder of Suraksha Eye Foundation"
              className="rounded-lg shadow-lg max-w-sm w-full h-auto" // Reduced size here
              loading="lazy"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Our Founder's Journey
              </h2>
              <div className="w-20 h-1 bg-cyan-600 mb-6"></div>
            </div>

            <p className="text-gray-700 mb-4">
              Dr. Akash Gupta founded Suraksha Eye Foundation in 2010 with a
              simple yet powerful vision: to bring quality eye care to everyone,
              regardless of their financial situation.
            </p>

            <p className="text-gray-700 mb-4">
              After witnessing countless cases of preventable blindness in rural
              West Bengal during his early medical career, Dr. Gupta was
              determined to make a difference. He realized that many people were
              losing their vision simply because they couldn't afford proper
              treatment or didn't have access to quality eye care facilities.
            </p>

            <p className="text-gray-700 mb-4">
              Starting with a small clinic and a team of dedicated volunteers,
              Suraksha Eye Foundation began organizing free eye camps in
              underserved areas. Over the years, we've grown to serve thousands
              of patients annually while maintaining our commitment to providing
              compassionate, high-quality care to those in need.
            </p>

            <blockquote className="italic text-cyan-700 border-l-4 border-cyan-600 pl-4 my-6">
              "Everyone deserves the gift of sight, regardless of their ability
              to pay. At Suraksha, we're committed to restoring vision and
              hope."
              <footer className="text-gray-600 mt-2">
                — Dr. Akash Gupta, Founder
              </footer>
            </blockquote>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FounderStory;
