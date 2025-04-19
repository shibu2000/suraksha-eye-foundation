import DonateHero from '../components/donate/DonateHero';
import DonationOptions from '../components/donate/DonationOptions';
import DonationImpact from '../components/donate/DonationImpact';

const DonatePage = () => {
  return (
    <div>
      <DonateHero />
      <DonationOptions />
      <DonationImpact />
    </div>
  );
};

export default DonatePage;