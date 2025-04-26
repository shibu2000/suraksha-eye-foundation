import { motion } from 'framer-motion';
import { MapPin, Calendar, Users } from 'lucide-react';

type EyeCampProps = {
  location: string;
  date: string;
  patientsServed: number;
  image: string;
  index: number;
};

const EyeCampCard = ({ location, date, patientsServed, image, index }: EyeCampProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true, margin: "-100px" }}
      className="bg-white rounded-lg shadow-md overflow-hidden"
    >
      <div className="relative h-48">
        <img 
          src={image} 
          alt={`Eye camp at ${location}`} 
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 bg-orange-500 text-white text-sm font-bold px-3 py-1 rounded-full">
          {date}
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-center mb-3">
          <MapPin className="h-5 w-5 text-cyan-600 mr-2" />
          <h3 className="text-lg font-semibold text-gray-800">{location}</h3>
        </div>
        
        <div className="flex items-center mb-4">
          <Calendar className="h-5 w-5 text-gray-400 mr-2" />
          <p className="text-gray-600 text-sm">{date}</p>
        </div>
        
        <div className="flex items-center">
          <Users className="h-5 w-5 text-gray-400 mr-2" />
          <p className="text-gray-600 text-sm">{patientsServed} patients served</p>
        </div>
        
        <div className="mt-6 pt-4 border-t border-gray-100 flex justify-between items-center">
          {/* <button className="text-cyan-600 font-medium hover:text-cyan-700 transition-colors text-sm">
            View Gallery
          </button> */}
          
          <div className="flex -space-x-2">
            {[1, 2, 3].map((_, i) => (
              <div 
                key={i}
                className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center overflow-hidden"
              >
                <img 
                  src={`https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=100`} 
                  alt="Volunteer"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
            <div className="w-8 h-8 rounded-full bg-cyan-100 border-2 border-white flex items-center justify-center text-xs font-medium text-cyan-600">
              +5
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default EyeCampCard;