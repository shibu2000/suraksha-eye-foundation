import { motion } from 'framer-motion';
import { Eye, Calendar, Users, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    icon: <Eye className="h-8 w-8 text-cyan-500" />,
    title: 'Painless Cataract Surgery',
    description: 'Advanced phacoemulsification technique ensuring quick recovery and minimal discomfort.',
    link: '/services#cataract'
  },
  {
    icon: <Calendar className="h-8 w-8 text-cyan-500" />,
    title: 'Free Eye Camps',
    description: 'Regular eye checkup camps in rural and underserved areas to detect and treat eye conditions.',
    link: '/eye-camps'
  },
  {
    icon: <Users className="h-8 w-8 text-cyan-500" />,
    title: 'Student Vision Program',
    description: 'Free vision screening and eyeglasses for students to support their education journey.',
    link: '/services#student'
  },
  {
    icon: <Award className="h-8 w-8 text-cyan-500" />,
    title: 'Senior Care',
    description: 'Specialized eye care services for seniors including glaucoma and retinal treatments.',
    link: '/services#senior'
  }
];

const ServiceHighlights = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We provide comprehensive eye care services with a focus on accessibility,
            quality, and compassionate care for all patients.
          </p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.map((service, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <div className="bg-cyan-50 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{service.title}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <Link 
                to={service.link} 
                className="text-cyan-600 hover:text-cyan-700 font-medium inline-flex items-center"
              >
                Learn more
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                </svg>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <div className="text-center mt-12">
          <Link 
            to="/services"
            className="bg-cyan-600 text-white hover:bg-cyan-700 px-6 py-3 rounded-md font-medium inline-block transition-colors"
          >
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServiceHighlights;