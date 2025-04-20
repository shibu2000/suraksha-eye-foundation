import ServiceHero from '../components/services/ServiceHero';
import ServiceCard from '../components/services/ServiceCard';
import TreatmentComparison from '../components/services/TreatmentComparison';
import { Eye, EyeOff, Users, Glasses, Stethoscope, Activity, Baby, Heart } from 'lucide-react';

const services = [
  {
    id: 'cataract',
    title: 'Painless Cataract Surgery',
    description: 'Advanced phacoemulsification technique ensuring quick recovery and minimal discomfort for patients of all ages.',
    icon: <Eye className="h-6 w-6 text-cyan-600" />,
    image: 'https://images.pexels.com/photos/4225880/pexels-photo-4225880.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    id: 'glaucoma',
    title: 'Glaucoma Treatment',
    description: 'Comprehensive diagnosis and management of glaucoma using the latest techniques and medications.',
    icon: <EyeOff className="h-6 w-6 text-cyan-600" />,
    image: 'https://images.pexels.com/photos/5752332/pexels-photo-5752332.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    id: 'student',
    title: 'Student Vision Program',
    description: 'Free vision screening and eyeglasses for students to support their education journey and improve learning outcomes.',
    icon: <Users className="h-6 w-6 text-cyan-600" />,
    image: 'https://images.pexels.com/photos/5752285/pexels-photo-5752285.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    id: 'eyewear',
    title: 'Prescription Eyewear',
    description: 'Quality prescription glasses and contact lenses at affordable prices, with free options for eligible patients.',
    icon: <Glasses className="h-6 w-6 text-cyan-600" />,
    image: 'https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    id: 'checkup',
    title: 'Comprehensive Eye Checkup',
    description: 'Complete eye examination including vision testing, pressure measurement, and retinal evaluation.',
    icon: <Stethoscope className="h-6 w-6 text-cyan-600" />,
    image: 'https://images.pexels.com/photos/4226119/pexels-photo-4226119.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    id: 'retina',
    title: 'Retinal Disorders',
    description: 'Specialized care for retinal conditions including diabetic retinopathy and age-related macular degeneration.',
    icon: <Activity className="h-6 w-6 text-cyan-600" />,
    image: 'https://images.pexels.com/photos/5752334/pexels-photo-5752334.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    id: 'pediatric',
    title: 'Pediatric Eye Care',
    description: 'Specialized eye care services for children, including early detection of vision problems and treatment.',
    icon: <Baby className="h-6 w-6 text-cyan-600" />,
    image: 'https://images.pexels.com/photos/4226264/pexels-photo-4226264.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    id: 'senior',
    title: 'Senior Care',
    description: 'Specialized eye care services for seniors including management of age-related eye conditions.',
    icon: <Heart className="h-6 w-6 text-cyan-600" />,
    image: 'https://images.pexels.com/photos/7108344/pexels-photo-7108344.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  }
];

const ServicesPage = () => {
  return (
    <div>
      <ServiceHero />
      
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                id={service.id}
                title={service.title}
                description={service.description}
                icon={service.icon}
                image={service.image}
              />
            ))}
          </div>
        </div>
      </section>
      
      <TreatmentComparison />
    </div>
  );
};

export default ServicesPage;