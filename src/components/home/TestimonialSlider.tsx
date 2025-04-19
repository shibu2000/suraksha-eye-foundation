import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    age: 67,
    image: 'https://images.pexels.com/photos/3812743/pexels-photo-3812743.jpeg?auto=compress&cs=tinysrgb&w=600',
    quote: 'After struggling with poor vision for years, Suraksha Eye Foundation changed my life with their free cataract surgery. Now I can see my grandchildren clearly again!',
    location: 'Kolkata, West Bengal'
  },
  {
    id: 2,
    name: 'Rajesh Kumar',
    age: 58,
    image: 'https://images.pexels.com/photos/834863/pexels-photo-834863.jpeg?auto=compress&cs=tinysrgb&w=600',
    quote: 'I attended one of their eye camps in my village and discovered I had early-stage glaucoma. The doctors provided immediate treatment, which saved my vision.',
    location: 'Burdwan, West Bengal'
  },
  {
    id: 3,
    name: 'Ananya Das',
    age: 12,
    image: 'https://images.pexels.com/photos/3662803/pexels-photo-3662803.jpeg?auto=compress&cs=tinysrgb&w=600',
    quote: 'I received free glasses through their school program. Now I can read the blackboard clearly and my grades have improved a lot!',
    location: 'Howrah, West Bengal'
  }
];

const TestimonialSlider = () => {
  const [current, setCurrent] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (autoplay) {
      interval = setInterval(() => {
        setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
      }, 5000);
    }
    
    return () => clearInterval(interval);
  }, [autoplay]);

  const handlePrev = () => {
    setAutoplay(false);
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setAutoplay(false);
    setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Patient Stories</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Hear from the people whose lives have been transformed through our services.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-lg shadow-lg p-8 md:p-12"
            >
              <Quote className="h-12 w-12 text-cyan-100 mb-6" />
              
              <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/3 mb-6 md:mb-0">
                  <img 
                    src={testimonials[current].image} 
                    alt={testimonials[current].name} 
                    className="w-32 h-32 object-cover rounded-full border-4 border-cyan-100 mx-auto"
                  />
                </div>
                
                <div className="md:w-2/3 md:pl-8">
                  <p className="text-gray-700 text-lg italic mb-6">
                    "{testimonials[current].quote}"
                  </p>
                  
                  <div>
                    <h4 className="text-xl font-bold text-gray-800">{testimonials[current].name}, {testimonials[current].age}</h4>
                    <p className="text-gray-500">{testimonials[current].location}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
          
          <div className="flex justify-center mt-8">
            <button 
              onClick={handlePrev}
              className="mx-2 bg-white text-cyan-600 p-2 rounded-full shadow hover:bg-cyan-50 transition"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setAutoplay(false);
                  setCurrent(index);
                }}
                className={`mx-1 w-3 h-3 rounded-full transition-colors ${
                  current === index ? 'bg-cyan-600' : 'bg-gray-300'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
            
            <button 
              onClick={handleNext}
              className="mx-2 bg-white text-cyan-600 p-2 rounded-full shadow hover:bg-cyan-50 transition"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSlider;