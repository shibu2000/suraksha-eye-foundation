import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Phone } from 'lucide-react';

const CallToAction = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-cyan-600 to-cyan-800 text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Support Our Mission</h2>
            <p className="text-lg mb-6 text-cyan-100">
              Your contribution can help restore sight to those who cannot afford eye care.
              Join us in our mission to eliminate preventable blindness.
            </p>
            
            <div className="mb-8">
              <div className="flex items-center mb-4">
                <Heart className="h-5 w-5 text-orange-300 mr-3" />
                <p className="text-cyan-100">Fund free cataract surgeries for the underprivileged</p>
              </div>
              <div className="flex items-center mb-4">
                <Heart className="h-5 w-5 text-orange-300 mr-3" />
                <p className="text-cyan-100">Support eye screening camps in rural areas</p>
              </div>
              <div className="flex items-center">
                <Heart className="h-5 w-5 text-orange-300 mr-3" />
                <p className="text-cyan-100">Help provide eyeglasses to children in need</p>
              </div>
            </div>
            
            <Link 
              to="/donate"
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-md font-medium inline-flex items-center transition-colors"
            >
              <Heart className="mr-2 h-4 w-4" />
              Donate Now
            </Link>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-8"
          >
            <h3 className="text-2xl font-semibold mb-6">Need Eye Care?</h3>
            <p className="mb-6 text-cyan-100">
              If you or someone you know needs eye care services, get in touch with us.
              We provide free eye checkups for seniors (40+) and students.
            </p>
            
            <div className="bg-white bg-opacity-5 rounded-lg p-6 mb-6">
              <h4 className="font-medium mb-2">Eligibility:</h4>
              <ul className="space-y-2 text-cyan-100">
                <li className="flex items-center">
                  <span className="h-2 w-2 bg-orange-400 rounded-full mr-2"></span>
                  Seniors aged 40 and above
                </li>
                <li className="flex items-center">
                  <span className="h-2 w-2 bg-orange-400 rounded-full mr-2"></span>
                  School and college students
                </li>
                <li className="flex items-center">
                  <span className="h-2 w-2 bg-orange-400 rounded-full mr-2"></span>
                  Low-income households
                </li>
              </ul>
            </div>
            
            <Link 
              to="/contact"
              className="bg-white text-cyan-700 hover:bg-cyan-50 px-6 py-3 rounded-md font-medium inline-flex items-center transition-colors w-full justify-center"
            >
              <Phone className="mr-2 h-4 w-4" />
              Contact Us
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;