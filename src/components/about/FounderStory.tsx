import { motion } from "framer-motion";
import { useMediaQuery } from "react-responsive";

const animationVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0 },
  hiddenMobile: { opacity: 0, y: 20 }, // Use y-axis for mobile to avoid horizontal shifts
  visibleMobile: { opacity: 1, y: 0 },
};

const FounderStory = () => {
  const isMobile = useMediaQuery({ maxWidth: 767 });

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-0 items-center">
          <motion.div
            initial={
              isMobile
                ? animationVariants.hiddenMobile
                : animationVariants.hidden
            }
            whileInView={
              isMobile
                ? animationVariants.visibleMobile
                : animationVariants.visible
            }
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <img
              src="/assets/images/pinaki-das.webp"
              alt="Dr. Akash Gupta, Founder of Suraksha Eye Foundation"
              className="rounded-lg shadow-lg max-w-sm w-full h-[500px] object-cover" // Reduced size here
              loading="lazy"
            />
          </motion.div>

          <motion.div
            initial={
              isMobile
                ? animationVariants.hiddenMobile
                : animationVariants.hidden
            }
            whileInView={
              isMobile
                ? animationVariants.visibleMobile
                : animationVariants.visible
            }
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
              Pinaki Das, BSc Optom, OD (UK), settlor of Suraksha Eye Foundation
              and one of its trustees.
            </p>

            <p className="text-gray-700 mb-4">
              Suraksha Eye Foundation was established in 2021 with a clear
              mission: to make quality eye care accessible to all, regardless of
              financial background.
            </p>

            <p className="text-gray-700 mb-4">
              Inspired by the growing number of preventable blindness cases he
              encountered in rural West Bengal, Pinaki Das was driven to create
              a solution. He observed that many individuals were losing their
              vision simply due to lack of access and affordability.
            </p>

            <p className="text-gray-700 mb-4">
              What began as a modest clinic with a few dedicated volunteers has
              now grown into a trusted organization that serves thousands each
              year. Through free eye camps and a patient-first approach,
              Suraksha Eye Foundation remains committed to delivering
              compassionate, high-quality eye care where it’s needed most.
            </p>

            <blockquote className="italic text-cyan-700 border-l-4 border-cyan-600 pl-4 my-6">
              "Everyone deserves the gift of sight, regardless of their ability
              to pay. At Suraksha, we're committed to restoring vision and
              hope."
              <footer className="text-gray-600 mt-2">
                — Dr. Pinaki Das, Founder
              </footer>
            </blockquote>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FounderStory;
