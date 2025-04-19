import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

type FaqItem = {
  question: string;
  answer: string;
};

type FaqAccordionProps = {
  title: string;
  faqs: FaqItem[];
};

const FaqAccordion = ({ title, faqs }: FaqAccordionProps) => {
  const [openIndices, setOpenIndices] = useState<number[]>([]);

  const toggleFaq = (index: number) => {
    if (openIndices.includes(index)) {
      setOpenIndices(openIndices.filter(i => i !== index));
    } else {
      setOpenIndices([...openIndices, index]);
    }
  };

  return (
    <div className="mb-10">
      <h2 className="text-xl font-bold text-gray-800 mb-6">{title}</h2>
      
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div 
            key={index}
            className="border border-gray-200 rounded-lg overflow-hidden"
          >
            <button
              className="w-full text-left flex justify-between items-center p-5 bg-white hover:bg-gray-50 transition-colors"
              onClick={() => toggleFaq(index)}
            >
              <span className="font-medium text-gray-800">{faq.question}</span>
              {openIndices.includes(index) ? (
                <ChevronUp className="h-5 w-5 text-cyan-600" />
              ) : (
                <ChevronDown className="h-5 w-5 text-cyan-600" />
              )}
            </button>
            
            <AnimatePresence>
              {openIndices.includes(index) && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="p-5 bg-gray-50 border-t border-gray-200">
                    <p className="text-gray-700">{faq.answer}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FaqAccordion;