import { motion } from "framer-motion";
import { useMediaQuery } from "react-responsive";

const animationVariants = {
  hidden: { opacity: 0, x: -30 }, // Desktop: Slide from left
  visible: { opacity: 1, x: 0 },
  hiddenMobile: { opacity: 0, y: 20 }, // Mobile: Slide from bottom
  visibleMobile: { opacity: 1, y: 0 },
};

const TreatmentComparison = () => {
  const isMobile = useMediaQuery({ maxWidth: 767 });

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Before & After Treatment
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            See the life-changing impact our eye care treatments have on
            patients' vision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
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
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            viewport={{ once: true, margin: "0% 0% -20% 0%" }}
            className="bg-white p-6 rounded-lg shadow-md"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              Cataract Surgery
            </h3>

            <div className="relative">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="text-center mb-2 text-gray-600 text-sm">
                    Before
                  </p>
                  <img
                    src="https://images.pexels.com/photos/8942553/pexels-photo-8942553.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                    alt="Before cataract surgery"
                    className="rounded-lg w-full h-48 object-cover"
                  />
                  <p className="mt-3 text-gray-700 text-sm">
                    Cloudy, blurred vision with decreased color perception
                  </p>
                </div>
                <div>
                  <p className="text-center mb-2 text-gray-600 text-sm">
                    After
                  </p>
                  <img
                    src="https://images.pexels.com/photos/4947406/pexels-photo-4947406.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                    alt="After cataract surgery"
                    className="rounded-lg w-full h-48 object-cover"
                  />
                  <p className="mt-3 text-gray-700 text-sm">
                    Clear vision with improved color and depth perception
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100">
                <p className="text-cyan-600 font-medium">
                  Recovery time: 2-4 weeks for complete healing
                </p>
              </div>
            </div>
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
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            viewport={{ once: true, margin: "0% 0% -20% 0%" }}
            className="bg-white p-6 rounded-lg shadow-md"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              Corrective Lenses
            </h3>

            <div className="relative">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="text-center mb-2 text-gray-600 text-sm">
                    Before
                  </p>
                  <img
                    src="https://images.pexels.com/photos/4116567/pexels-photo-4116567.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="Before corrective lenses"
                    className="rounded-lg w-full h-48 object-cover"
                  />
                  <p className="mt-3 text-gray-700 text-sm">
                    Blurry, unfocused vision making daily tasks difficult
                  </p>
                </div>
                <div>
                  <p className="text-center mb-2 text-gray-600 text-sm">
                    After
                  </p>
                  <img
                    src="https://images.pexels.com/photos/4116560/pexels-photo-4116560.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="After corrective lenses"
                    className="rounded-lg w-full h-48 object-cover"
                  />
                  <p className="mt-3 text-gray-700 text-sm">
                    Clear, crisp vision with proper focus and clarity
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100">
                <p className="text-cyan-600 font-medium">
                  Immediate improvement with proper prescription
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TreatmentComparison;
