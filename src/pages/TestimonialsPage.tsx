import TestimonialHero from "../components/testimonials/TestimonialHero";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Arup Mondal",
    age: 23,
    image: "/assets/images/testimonials/arup.jpg",
    quote:
      "After struggling with poor vision for years, Suraksha Eye Foundation changed my life with their free cataract surgery. Now I can see my grandchildren clearly again!",
    location: "Medinipur, West Bengal",
    treatmentType: "Cataract Surgery",
  },
  {
    id: 2,
    name: "Subarna Ghorai",
    age: 23,
    image: "/assets/images/testimonials/subarna.jpg",
    quote:
      "I attended one of their eye camps in my village and discovered I had early-stage glaucoma. The doctors provided immediate treatment, which saved my vision.",
    location: "Medinipur, West Bengal",
    treatmentType: "Glaucoma Treatment",
  },
  // {
  //   id: 3,
  //   name: 'Ananya Das',
  //   age: 12,
  //   image: 'https://images.pexels.com/photos/3662803/pexels-photo-3662803.jpeg?auto=compress&cs=tinysrgb&w=600',
  //   quote: 'I received free glasses through their school program. Now I can read the blackboard clearly and my grades have improved a lot!',
  //   location: 'Howrah, West Bengal',
  //   treatmentType: 'Prescription Glasses'
  // },
  // {
  //   id: 4,
  //   name: 'Mohan Singh',
  //   age: 72,
  //   image: 'https://images.pexels.com/photos/2269872/pexels-photo-2269872.jpeg?auto=compress&cs=tinysrgb&w=600',
  //   quote: 'I had been suffering from blurry vision for months. The doctors at Suraksha diagnosed and treated my macular degeneration, significantly improving my quality of life.',
  //   location: 'Midnapore, West Bengal',
  //   treatmentType: 'Retinal Treatment'
  // },
  // {
  //   id: 5,
  //   name: 'Sneha Gupta',
  //   age: 35,
  //   image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=600',
  //   quote: 'As a teacher, my vision is crucial. Suraksha provided me with affordable LASIK surgery, and now I can teach without glasses for the first time in 20 years!',
  //   location: 'Kolkata, West Bengal',
  //   treatmentType: 'LASIK Surgery'
  // },
  // {
  //   id: 6,
  //   name: 'Ravi Patel',
  //   age: 45,
  //   image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=600',
  //   quote: 'The doctors at Suraksha Eye Foundation detected my diabetic retinopathy during a routine checkup. Their early intervention and treatment plan helped save my vision.',
  //   location: 'Purulia, West Bengal',
  //   treatmentType: 'Diabetic Retinopathy Treatment'
  // }
];

const TestimonialsPage = () => {
  return (
    <div>
      <TestimonialHero />

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Patient Success Stories
            </h2>
            <p className="text-gray-600">
              Read about the experiences of those who have received care at
              Suraksha Eye Foundation. These stories highlight the impact of our
              services on people's lives.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, margin: "-100px" }}
                className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col"
              >
                <div className="relative h-48">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                  <div className="absolute bottom-0 left-0 p-6">
                    <h3 className="text-white font-bold text-xl">
                      {testimonial.name}, {testimonial.age}
                    </h3>
                    <p className="text-cyan-100">{testimonial.location}</p>
                  </div>
                </div>

                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div className="flex items-start mb-4">
                    <Quote className="h-8 w-8 text-cyan-100 mr-2 flex-shrink-0" />
                    <p className="text-gray-700 italic">{testimonial.quote}</p>
                  </div>

                  <div className="pt-4 border-t border-gray-100">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500">Treatment:</span>
                      <span className="bg-cyan-50 text-cyan-700 px-3 py-1 rounded-full text-sm font-medium">
                        {testimonial.treatmentType}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              Share Your Story
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto mb-8">
              If you've been treated at Suraksha Eye Foundation and would like
              to share your experience, we'd love to hear from you. Your story
              could inspire others to seek the care they need.
            </p>
            <a
              href="mailto:surakshaeyefoundation01@gmail.com"
              className="bg-cyan-600 text-white hover:bg-cyan-700 px-6 py-3 rounded-md font-medium inline-block transition-colors"
            >
              Submit Your Story
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TestimonialsPage;
