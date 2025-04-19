import { motion } from 'framer-motion';
import { MapPin, Calendar, Clock } from 'lucide-react';

const upcomingCamps = [
  {
    id: 1,
    location: 'Burdwan District',
    venue: 'Community Hall, Near Bus Stand',
    date: 'June 15, 2025',
    time: '9:00 AM - 4:00 PM'
  },
  {
    id: 2,
    location: 'Hooghly District',
    venue: 'Primary School Ground',
    date: 'June 22, 2025',
    time: '9:00 AM - 4:00 PM'
  },
  {
    id: 3,
    location: 'Bankura District',
    venue: 'Town Hall',
    date: 'July 5, 2025',
    time: '9:00 AM - 4:00 PM'
  }
];

const UpcomingCamps = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Upcoming Eye Camps</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Join us at our upcoming free eye camps. No registration required, just walk in during the camp hours.
          </p>
        </div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1 }}
          viewport={{ once: true }}
        >
          {upcomingCamps.map((camp, index) => (
            <motion.div
              key={camp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg shadow-md p-6 border-l-4 border-cyan-600"
            >
              <div className="flex items-center mb-4">
                <Calendar className="h-6 w-6 text-cyan-600 mr-3" />
                <h3 className="text-xl font-semibold text-gray-800">{camp.date}</h3>
              </div>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-start">
                  <MapPin className="h-5 w-5 text-gray-400 mr-3 mt-0.5" />
                  <div>
                    <p className="text-gray-800 font-medium">{camp.location}</p>
                    <p className="text-gray-600 text-sm">{camp.venue}</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <Clock className="h-5 w-5 text-gray-400 mr-3" />
                  <p className="text-gray-600">{camp.time}</p>
                </div>
              </div>
              
              <div className="bg-cyan-50 rounded-lg p-4">
                <h4 className="text-sm font-medium text-cyan-700 mb-2">Services Offered:</h4>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li className="flex items-center">
                    <span className="h-1.5 w-1.5 bg-cyan-600 rounded-full mr-2"></span>
                    Free eye examination
                  </li>
                  <li className="flex items-center">
                    <span className="h-1.5 w-1.5 bg-cyan-600 rounded-full mr-2"></span>
                    Vision testing
                  </li>
                  <li className="flex items-center">
                    <span className="h-1.5 w-1.5 bg-cyan-600 rounded-full mr-2"></span>
                    Free glasses for eligible patients
                  </li>
                  <li className="flex items-center">
                    <span className="h-1.5 w-1.5 bg-cyan-600 rounded-full mr-2"></span>
                    Cataract screening and referrals
                  </li>
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <div className="mt-12 text-center">
          <p className="text-gray-700 mb-4">
            For information about bringing an eye camp to your area, please contact us.
          </p>
          <a 
            href="tel:+917003938391"
            className="bg-cyan-600 text-white hover:bg-cyan-700 px-6 py-3 rounded-md font-medium inline-block transition-colors"
          >
            Call: +91 7003938391
          </a>
        </div>
      </div>
    </section>
  );
};

export default UpcomingCamps;