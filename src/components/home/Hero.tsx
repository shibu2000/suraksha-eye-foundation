import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, Phone } from 'lucide-react';
import BackgroundSlider from './BackgroundSlider';

const Hero = () => {
  return (
    <div className="relative min-h-screen flex items-center">
      <BackgroundSlider />
      
      <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-xl"
            >
              {/* <div className="bg-orange-500 text-white rounded-full px-4 py-1 text-sm inline-block mb-4">
                Free Eye Checkup for 40+ and Students
              </div> */}
              <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4 text-white">
                Bringing Clear Vision to Everyone
              </h1>
              <p className="text-lg mb-8 text-cyan-100">
                Suraksha Eye Foundation is dedicated to providing quality eye care 
                services to all, regardless of their financial situation. We believe 
                everyone deserves the gift of sight.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/services" 
                  className="bg-white text-cyan-700 hover:bg-cyan-50 px-6 py-3 rounded-md font-medium flex items-center justify-center sm:justify-start transition-colors"
                >
                  Our Services
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Link>
                <Link 
                  to="/contact"
                  className="bg-transparent border-2 border-white hover:bg-white hover:text-cyan-700 text-white px-6 py-3 rounded-md font-medium flex items-center justify-center sm:justify-start transition-colors"
                >
                  <Phone className="mr-2 h-4 w-4" />
                  Contact Now
                </Link>
              </div>
            </motion.div>
          </div>
          
          {/* <div className="md:w-1/2">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="rounded-lg overflow-hidden shadow-xl bg-white/10 backdrop-blur-sm p-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="bg-white/20 rounded-lg p-4">
                      <h3 className="text-white font-semibold">20,000+</h3>
                      <p className="text-cyan-100 text-sm">Patients Served</p>
                    </div>
                    <div className="bg-white/20 rounded-lg p-4">
                      <h3 className="text-white font-semibold">50+</h3>
                      <p className="text-cyan-100 text-sm">Districts Covered</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-white/20 rounded-lg p-4">
                      <h3 className="text-white font-semibold">5,000+</h3>
                      <p className="text-cyan-100 text-sm">Surgeries</p>
                    </div>
                    <div className="bg-white/20 rounded-lg p-4">
                      <h3 className="text-white font-semibold">100+</h3>
                      <p className="text-cyan-100 text-sm">Volunteers</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default Hero;