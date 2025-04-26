import EyeCampHero from '../components/eyecamps/EyeCampHero';
import EyeCampCard from '../components/eyecamps/EyeCampCard';
import UpcomingCamps from '../components/eyecamps/UpcomingCamps';

const pastCamps = [
  {
    location: 'Purulia District',
    date: 'March 15, 2025',
    patientsServed: 176,
    image: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    location: 'Midnapore',
    date: 'February 28, 2025',
    patientsServed: 203,
    image: 'https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    location: 'Howrah',
    date: 'February 10, 2025',
    patientsServed: 167,
    image: 'https://images.pexels.com/photos/5214949/pexels-photo-5214949.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    location: 'Murshidabad',
    date: 'January 25, 2025',
    patientsServed: 189,
    image: 'https://images.pexels.com/photos/5407022/pexels-photo-5407022.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    location: 'North 24 Parganas',
    date: 'January 12, 2025',
    patientsServed: 215,
    image: 'https://images.pexels.com/photos/5327639/pexels-photo-5327639.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    location: 'South 24 Parganas',
    date: 'December 18, 2024',
    patientsServed: 198,
    image: 'https://images.pexels.com/photos/5327655/pexels-photo-5327655.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  }
];

const EyeCampsPage = () => {
  return (
    <div>
      <EyeCampHero />
      
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Recent Eye Camps</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              View our recent free eye camps that have provided essential eye care services
              to communities across West Bengal.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pastCamps.map((camp, index) => (
              <EyeCampCard
                key={index}
                location={camp.location}
                date={camp.date}
                patientsServed={camp.patientsServed}
                image={camp.image}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>
      
      {/* <UpcomingCamps /> */}
    </div>
  );
};

export default EyeCampsPage;