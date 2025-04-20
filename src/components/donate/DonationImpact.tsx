import { motion } from 'framer-motion';
import { Eye, Glasses, Stethoscope, Users } from 'lucide-react';

const impactCards = [
  {
    icon: <Eye className="h-10 w-10 text-cyan-600" />,
    amount: '₹2,500',
    title: 'Cataract Surgery',
    description: 'Funds one complete cataract surgery for a patient in need, including pre-op evaluation, surgery, and post-op care.'
  },
  {
    icon: <Glasses className="h-10 w-10 text-cyan-600" />,
    amount: '₹500',
    title: 'Spectacles for Children',
    description: 'Provides prescription glasses for 2 students, helping them see clearly and improve their academic performance.'
  },
  {
    icon: <Stethoscope className="h-10 w-10 text-cyan-600" />,
    amount: '₹5,000',
    title: 'Eye Screening Camp',
    description: 'Supports a one-day eye screening camp that can serve up to 100 patients in a rural community.'
  },
  {
    icon: <Users className="h-10 w-10 text-cyan-600" />,
    amount: '₹1,000',
    title: 'Medication Support',
    description: 'Provides essential eye medications and treatments for 5 patients with conditions like glaucoma.'
  }
];

const DonationImpact = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Your Donation's Impact</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            See how your contribution makes a real difference in the lives of people who need eye care.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {impactCards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg shadow-md p-6 text-center"
            >
              <div className="bg-cyan-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                {card.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-cyan-600 mb-2">{card.amount}</h3>
              <h4 className="text-lg font-semibold text-gray-800 mb-3">{card.title}</h4>
              <p className="text-gray-600">{card.description}</p>
            </motion.div>
          ))}
        </div>
        
        {/* <div className="mt-12 p-6 bg-white rounded-lg shadow-md max-w-3xl mx-auto">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Tax Benefits</h3>
          <p className="text-gray-700 mb-4">
            All donations to Suraksha Eye Foundation are eligible for tax benefits under Section 80G of the Income Tax Act.
            You will receive an official receipt for your donation that can be used for tax deduction purposes.
          </p>
          <p className="bg-cyan-50 p-4 rounded-md text-cyan-700">
            For any questions about tax benefits or to request a donation receipt, please contact us at
            <a href="mailto:donations@surakshaeye.org" className="font-medium hover:underline"> donations@surakshaeye.org</a>
          </p>
        </div> */}
      </div>
    </section>
  );
};

export default DonationImpact;