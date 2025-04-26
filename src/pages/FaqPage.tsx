import FaqHero from "../components/faq/FaqHero";
import FaqAccordion from "../components/faq/FaqAccordion";

const generalFaqs = [
  {
    question: "What services does Suraksha Eye Foundation offer?",
    answer:
      "We offer a comprehensive range of eye care services including free eye checkups, cataract surgeries, glaucoma treatment, prescription eyewear, retinal disorder treatments, pediatric eye care, and specialized care for seniors.",
  },
  {
    question: "Who is eligible for free services?",
    answer:
      "Our services are completely free and available to everyone. We also organize free eye camps in rural and underserved areas to support the general public.",
  },
  {
    question: "How can I schedule an appointment?",
    answer:
      "You can schedule an appointment by calling our helpline at +91 7003938391, filling out the contact form on our website, or visiting our facility in person during operating hours.",
  },
  {
    question: "Do I need a referral to visit Suraksha Eye Foundation?",
    answer:
      "No, you do not need a referral. We welcome walk-in patients, though we recommend scheduling an appointment to minimize waiting time.",
  },
];

const treatmentFaqs = [
  {
    question: "What is cataract surgery, and how is it performed?",
    answer:
      "Cataract surgery is a procedure to remove the cloudy lens of your eye and replace it with an artificial lens. At Suraksha, we use the advanced phacoemulsification technique, which requires tiny incisions and typically doesn't need stitches. The procedure usually takes about 15-20 minutes and is performed under local anesthesia.",
  },
  {
    question: "How long is the recovery time after cataract surgery?",
    answer:
      "Most patients notice improved vision within a few days, but complete healing may take 4-6 weeks. We provide detailed post-operative care instructions and schedule follow-up appointments to monitor your recovery.",
  },
  {
    question: "What types of eyeglasses do you provide?",
    answer:
      "We offer a wide range of prescription eyeglasses including single vision, bifocal, and progressive lenses. For eligible patients (seniors, students, and low-income individuals), we provide free basic eyeglasses.",
  },
  {
    question: "Does Suraksha Eye Foundation perform LASIK surgery?",
    answer:
      "Yes, we offer LASIK and other refractive surgeries. During your consultation, our specialists will determine if you're a suitable candidate based on your eye health, prescription stability, corneal thickness, and other factors.",
  },
];

const donationFaqs = [
  {
    question: "How are donations to Suraksha Eye Foundation used?",
    answer:
      "Donations are used to fund free eye surgeries, purchase medical equipment, conduct eye camps in rural areas, provide free glasses to children and seniors, and support our operational costs. We maintain complete transparency in the use of funds.",
  },
  {
    question: "Are donations tax-deductible?",
    answer:
      "Yes, all donations to Suraksha Eye Foundation are eligible for tax benefits under Section 80G of the Income Tax Act in India. We provide official receipts for all donations received.",
  },
  {
    question: "Can I donate for a specific cause or treatment?",
    answer:
      "Yes, you can specify if you want your donation to be used for a particular purpose such as cataract surgeries, children's glasses, or eye camps in a specific region. Please note your preference when making the donation.",
  },
  {
    question: "How can I verify that my donation was received?",
    answer:
      "We send acknowledgment receipts for all donations via email or post, depending on your preference. You can also contact our donation department at donations@surakshaeye.org to verify your contribution.",
  },
];

const FaqPage = () => {
  return (
    <div>
      <FaqHero />

      <section className="py-16 bg-white border px-8 lg:px-24">
        <div className="container mx-auto px-0 md:px-4 max-w-4xl">
          <FaqAccordion title="General Questions" faqs={generalFaqs} />
          <FaqAccordion title="Treatment & Procedures" faqs={treatmentFaqs} />
          <FaqAccordion title="Donations & Support" faqs={donationFaqs} />

          <div className="mt-16 bg-gray-50 rounded-lg p-8 text-center">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              Still Have Questions?
            </h3>
            <p className="text-gray-600 mb-6">
              If you couldn't find the answer to your question, please feel free
              to contact us. Our team is always ready to help.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a
                href="tel:+917003938391"
                className="bg-cyan-600 text-white hover:bg-cyan-700 px-6 py-3 rounded-md font-medium inline-block transition-colors"
              >
                Call Us
              </a>
              <a
                href="mailto:info@surakshaeye.org"
                className="bg-white border border-cyan-600 text-cyan-600 hover:bg-cyan-50 px-6 py-3 rounded-md font-medium inline-block transition-colors"
              >
                Email Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FaqPage;
