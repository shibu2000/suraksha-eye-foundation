import { motion } from 'framer-motion';
import { Eye, Heart, Goal } from 'lucide-react';

const MissionVision = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Mission & Vision</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            At Suraksha Eye Foundation, we're guided by a strong sense of purpose
            and a clear vision for the future of eye care in our community.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-white rounded-lg shadow-md p-8 border-t-4 border-cyan-600"
          >
            <div className="bg-cyan-50 rounded-full w-16 h-16 flex items-center justify-center mb-6">
              <Eye className="h-8 w-8 text-cyan-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">Our Mission</h3>
            <p className="text-gray-600">
              To provide accessible, affordable, and high-quality eye care services 
              to all, with a special focus on serving underprivileged communities 
              and preventing avoidable blindness.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white rounded-lg shadow-md p-8 border-t-4 border-orange-500"
          >
            <div className="bg-orange-50 rounded-full w-16 h-16 flex items-center justify-center mb-6">
              <Goal className="h-8 w-8 text-orange-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">Our Vision</h3>
            <p className="text-gray-600">
              A future where no one suffers from preventable blindness, and where 
              everyone has access to the eye care they need for a better quality of 
              life, regardless of their economic status.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="bg-white rounded-lg shadow-md p-8 border-t-4 border-cyan-600"
          >
            <div className="bg-cyan-50 rounded-full w-16 h-16 flex items-center justify-center mb-6">
              <Heart className="h-8 w-8 text-cyan-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">Our Values</h3>
            <ul className="text-gray-600 space-y-2">
              <li className="flex items-start">
                <span className="h-2 w-2 bg-cyan-600 rounded-full mr-2 mt-2"></span>
                <span>Compassion in every interaction</span>
              </li>
              <li className="flex items-start">
                <span className="h-2 w-2 bg-cyan-600 rounded-full mr-2 mt-2"></span>
                <span>Excellence in medical care</span>
              </li>
              <li className="flex items-start">
                <span className="h-2 w-2 bg-cyan-600 rounded-full mr-2 mt-2"></span>
                <span>Accessibility for all</span>
              </li>
              <li className="flex items-start">
                <span className="h-2 w-2 bg-cyan-600 rounded-full mr-2 mt-2"></span>
                <span>Integrity in everything we do</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;