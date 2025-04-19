// src/pages/ServiceDetailPage.tsx
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";

import { ReactNode } from "react";
import {
  Eye,
  EyeOff,
  Users,
  Glasses,
  Stethoscope,
  Activity,
  Baby,
  Heart,
} from "lucide-react";

export interface ServiceData {
  id: string;
  title: string;
  icon: ReactNode;
  image: string;
  summary: string;
  fullDescription: string;
  steps?: string[];
  stats?: { label: string; value: string }[];
  faq?: { question: string; answer: string }[];
}

export const services: ServiceData[] = [
  {
    id: "free-eye-surgery",
    title: "Free Eye Surgery Program",
    icon: <Eye className="h-6 w-6 text-cyan-600" />,
    image: "https://images.pexels.com/photos/5726804/pexels-photo-5726804.jpeg",
    summary:
      "Life-changing cataract and vision-restoring surgeries at no cost.",
    fullDescription: `Our Free Eye Surgery Program offers complete eye treatment, from diagnosis to post-surgery care, fully funded for underprivileged patients. We operate rural camps, collaborate with hospitals, and provide follow-up support.`,
    steps: [
      "Register patient",
      "Pre-surgery eye checkup",
      "Surgery by experts",
      "Follow-up care",
    ],
    stats: [
      { label: "Surgeries Done", value: "15,000+" },
      { label: "Camps Held", value: "120+" },
      { label: "Cost for Patient", value: "₹0" },
    ],
    faq: [
      {
        question: "Is the surgery really free?",
        answer:
          "Yes. We cover everything including diagnostics, medicines, and transportation.",
      },
      {
        question: "Who can apply?",
        answer:
          "Anyone in financial need suffering from cataracts or operable vision issues.",
      },
    ],
  },
  // Add more services...
];

const ServiceDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const service = services.find((s) => s.id === id);

  if (!service) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center p-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Service Not Found
        </h1>
        <Link to="/services" className="text-cyan-600 hover:underline">
          Back to Services
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Hero */}
      <section className="pt-24 pb-16 bg-cyan-700 text-white text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-4">{service.icon}</div>
          <h1 className="text-4xl font-bold">{service.title}</h1>
          <p className="mt-4 text-cyan-100 max-w-2xl mx-auto">
            {service.summary}
          </p>
        </motion.div>
      </section>

      {/* Image + Full Description */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <img
            src={service.image}
            alt={service.title}
            className="rounded-lg shadow-md"
          />
          <div>
            <h2 className="text-2xl font-semibold mb-4">About the Program</h2>
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">
              {service.fullDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Steps */}
      {service.steps && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-semibold mb-8 text-center">
              How It Works
            </h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {service.steps.map((step, idx) => (
                <div key={idx} className="bg-white shadow p-4 rounded-lg">
                  <div className="text-cyan-600 text-3xl font-bold">
                    {idx + 1}
                  </div>
                  <p className="mt-2 font-medium">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Stats */}
      {service.stats && (
        <section className="py-16 bg-white text-center">
          <div className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {service.stats.map((stat, i) => (
              <div key={i}>
                <div className="text-4xl font-bold text-cyan-600">
                  {stat.value}
                </div>
                <p className="mt-2 text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* FAQ */}
      {service.faq && (
        <section className="py-16 bg-cyan-50">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-2xl font-semibold mb-8 text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {service.faq.map((faq, i) => (
                <div key={i}>
                  <h4 className="font-semibold">{faq.question}</h4>
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 bg-cyan-700 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">
          Want to Help or Need Assistance?
        </h2>
        <p className="mb-6 text-cyan-100">
          You can register a patient or contribute to the cause today.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/donate"
            className="bg-white text-cyan-700 px-6 py-3 rounded shadow"
          >
            Donate Now
          </Link>
          <Link
            to="/register-patient"
            className="bg-white text-cyan-700 px-6 py-3 rounded shadow"
          >
            Register a Patient
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetailPage;
