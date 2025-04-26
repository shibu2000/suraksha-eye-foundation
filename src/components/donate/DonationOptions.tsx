import { motion } from "framer-motion";
import { Landmark, QrCode, Smartphone, CreditCard } from "lucide-react";
import { useState } from "react";

const DonationOptions = () => {
  // State to manage button text after copying
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    // Copy the text to clipboard
    navigator.clipboard
      .writeText(text)
      .then(() => {
        setCopied(true); // Change button text to "Copied!" after successful copy
        setTimeout(() => {
          setCopied(false); // Reset back to "Copy" after a few seconds
        }, 2000); // Reset after 2 seconds
      })
      .catch((err) => {
        console.error("Failed to copy text: ", err);
      });
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Ways to Donate
            </h2>
            <p className="text-gray-600">
              Choose the donation method that works best for you. All
              contributions are tax-deductible.
            </p>
          </div>

          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg shadow-md p-6 border-l-4 border-cyan-600"
            >
              <div className="flex items-center mb-4">
                <QrCode className="h-6 w-6 text-cyan-600 mr-3" />
                <h3 className="text-xl font-semibold text-gray-800">
                  Scan & Pay
                </h3>
              </div>

              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="bg-gray-100 p-4 rounded-lg">
                  <img
                    src="/assets/images/suraksha-donate-qr.webp"
                    alt="Donation QR Code"
                    className="w-48 object-contain"
                  />
                </div>

                <div>
                  <p className="text-gray-700 mb-4">
                    Scan this QR code with any UPI app (Google Pay, PhonePe,
                    Paytm, etc.) to make an instant donation.
                  </p>
                  <p className="bg-cyan-50 p-3 rounded-md text-cyan-700 font-medium">
                    The QR code will automatically direct your payment to
                    Suraksha Eye Foundation.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg shadow-md p-6 border-l-4 border-cyan-600"
            >
              <div className="flex items-center mb-4">
                <Smartphone className="h-6 w-6 text-cyan-600 mr-3" />
                <h3 className="text-xl font-semibold text-gray-800">UPI ID</h3>
              </div>

              <p className="text-gray-700 mb-4">
                Use our UPI ID to send your donation directly from your
                preferred UPI app.
              </p>

              <div className="bg-gray-100 p-4 rounded-lg flex items-center justify-between">
                <p className="font-mono text-gray-800 font-medium">
                  8017542921@ybl
                </p>
                <button
                  className="text-cyan-600 hover:text-cyan-700 font-medium"
                  onClick={() => handleCopy("8017542921@ybl")} // Pass UPI ID to copy function
                >
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg shadow-md p-6 border-l-4 border-cyan-600"
            >
              <div className="flex items-center mb-4">
                <Landmark className="h-6 w-6 text-cyan-600 mr-3" />
                <h3 className="text-xl font-semibold text-gray-800">
                  Bank Transfer
                </h3>
              </div>

              <p className="text-gray-700 mb-4">
                You can also donate via direct bank transfer using the following
                details:
              </p>

              <div className="bg-gray-100 p-4 rounded-lg space-y-4">
                <div className="flex flex-col sm:flex-row justify-between">
                  <p className="text-gray-600">Account Name:</p>
                  <p className="text-gray-800 font-medium">
                    Suraksha Eye Foundation
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row justify-between">
                  <p className="text-gray-600">Account Number:</p>
                  <p className="text-gray-800 font-medium">8568201000228</p>
                </div>
                <div className="flex flex-col sm:flex-row justify-between">
                  <p className="text-gray-600">IFSC Code:</p>
                  <p className="text-gray-800 font-medium">CNRB0008568</p>
                </div>
                <div className="flex flex-col sm:flex-row justify-between">
                  <p className="text-gray-600">Bank:</p>
                  <p className="text-gray-800 font-medium">Canara Bank</p>
                </div>
                <div className="flex flex-col sm:flex-row justify-between">
                  <p className="text-gray-600">Branch:</p>
                  <p className="text-gray-800 font-medium">
                    Govindpur, Kolkata
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg shadow-md p-6 border-l-4 border-cyan-600"
            >
              <div className="flex items-center mb-4">
                <CreditCard className="h-6 w-6 text-cyan-600 mr-3" />
                <h3 className="text-xl font-semibold text-gray-800">
                  Card Payment
                </h3>
              </div>

              <p className="text-gray-700 mb-4">
                For credit/debit card donations, please call us at +91
                7003938391. We'll assist you with the payment process.
              </p>

              <a
                href="tel:+917003938391"
                className="bg-cyan-600 text-white hover:bg-cyan-700 px-6 py-3 rounded-md font-medium inline-block transition-colors"
              >
                Call Now
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DonationOptions;
