import { motion } from 'framer-motion';

const milestones = [
  {
    year: 2010,
    title: 'Foundation Established',
    description: 'Dr. Akash Gupta established Suraksha Eye Foundation with a small clinic in Kolkata.'
  },
  {
    year: 2012,
    title: 'First Eye Camp',
    description: 'Organized our first free eye camp in rural West Bengal, serving over 200 patients.'
  },
  {
    year: 2015,
    title: 'New Facility',
    description: 'Opened a larger facility with modern equipment to serve more patients.'
  },
  {
    year: 2017,
    title: 'School Vision Program',
    description: 'Launched program providing free eye checkups and glasses to school children.'
  },
  {
    year: 2020,
    title: '10,000 Surgeries',
    description: 'Celebrated milestone of completing 10,000 free cataract surgeries.'
  },
  {
    year: 2023,
    title: 'Rural Outreach Expansion',
    description: 'Expanded services to 50+ districts across West Bengal and neighboring states.'
  }
];

const Timeline = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Journey</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Since our founding in 2010, Suraksha Eye Foundation has been on a mission
            to bring quality eye care to all. Here are some key milestones in our journey.
          </p>
        </div>
        
        <div className="relative">
          {/* Vertical line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-cyan-200"></div>
          
          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`flex flex-col md:flex-row items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className="md:w-1/2 mb-6 md:mb-0 md:px-8">
                  <div className={`text-right ${index % 2 !== 0 ? 'md:text-left' : ''}`}>
                    <div className="inline-block bg-cyan-600 text-white text-sm font-semibold px-3 py-1 rounded mb-2">
                      {milestone.year}
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{milestone.title}</h3>
                    <p className="text-gray-600">{milestone.description}</p>
                  </div>
                </div>
                
                <div className="md:w-0 flex justify-center">
                  <div className="w-10 h-10 bg-cyan-600 rounded-full border-4 border-white shadow z-10 flex items-center justify-center">
                    <span className="text-white font-bold">{index + 1}</span>
                  </div>
                </div>
                
                <div className="md:w-1/2 md:px-8"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;