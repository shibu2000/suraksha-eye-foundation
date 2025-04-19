import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { EyeOff, Heart, MapPin, Users } from 'lucide-react';

const counters = [
  {
    icon: <Users className="h-8 w-8 text-orange-500" />,
    value: 20000,
    label: 'Patients Served',
    suffix: '+'
  },
  {
    icon: <MapPin className="h-8 w-8 text-orange-500" />,
    value: 50,
    label: 'Districts Covered',
    suffix: '+'
  },
  {
    icon: <EyeOff className="h-8 w-8 text-orange-500" />,
    value: 5000,
    label: 'Surgeries Performed',
    suffix: '+'
  },
  {
    icon: <Heart className="h-8 w-8 text-orange-500" />,
    value: 100,
    label: 'Volunteers',
    suffix: '+'
  }
];

const ImpactCounter = () => {
  // For each counter, create a state to track its current display value
  const [counts, setCounts] = useState(counters.map(() => 0));
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    let timeouts: NodeJS.Timeout[] = [];
    let shouldAnimate = false;

    const handleScroll = () => {
      const element = document.getElementById('impact-counter');
      if (element && !hasAnimated) {
        const rect = element.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;
        
        if (isVisible) {
          shouldAnimate = true;
          setHasAnimated(true);
          window.removeEventListener('scroll', handleScroll);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Check visibility on initial render
    handleScroll();

    if (shouldAnimate || hasAnimated) {
      counters.forEach((counter, index) => {
        const duration = 2000; // Animation duration in ms
        const steps = 30; // Number of steps to reach the target
        const interval = duration / steps;
        const incrementValue = counter.value / steps;
        
        let currentStep = 0;
        
        const animateCounter = () => {
          timeouts[index] = setTimeout(() => {
            currentStep++;
            
            setCounts(prev => {
              const newCounts = [...prev];
              const newValue = Math.min(Math.ceil(incrementValue * currentStep), counter.value);
              newCounts[index] = newValue;
              return newCounts;
            });
            
            if (currentStep < steps) {
              animateCounter();
            }
          }, interval);
        };
        
        animateCounter();
      });
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      timeouts.forEach(timeout => clearTimeout(timeout));
    };
  }, [hasAnimated]);

  return (
    <section id="impact-counter" className="py-16 bg-cyan-700 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Impact</h2>
          <p className="max-w-2xl mx-auto text-cyan-100">
            Over the years, Suraksha Eye Foundation has made a significant impact
            in providing quality eye care to those in need. Here's a glimpse of our journey.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {counters.map((counter, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white bg-opacity-10 rounded-lg p-6 text-center backdrop-blur-sm"
            >
              <div className="mx-auto mb-4 bg-white bg-opacity-20 w-16 h-16 rounded-full flex items-center justify-center">
                {counter.icon}
              </div>
              <div className="text-4xl font-bold mb-2">
                {counts[index].toLocaleString()}{counter.suffix}
              </div>
              <p className="text-cyan-100">{counter.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactCounter;