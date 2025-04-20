import { Phone, Mail, MapPin, Clock } from "lucide-react";

const ContactInfo = () => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Get in Touch</h2>

      <div className="grid grid-cols-1 gap-2 gap-y-5">
        <div className="flex items-start">
          <Phone className="h-6 w-6 text-cyan-600 mr-4 mt-1" />
          <div>
            <h3 className="font-medium text-gray-800 mb-1">Phone</h3>
            <p className="text-gray-600 mb-1">+91 7003938391</p>
            <p className="text-gray-600">+91 6290 341 500</p>
          </div>
        </div>

        <div className="flex items-start">
          <Mail className="h-6 w-6 text-cyan-600 mr-4 mt-1" />
          <div>
            <h3 className="font-medium text-gray-800 mb-1">Email</h3>
            <p className="text-gray-600 mb-1">
              surakshaeyefoundation01@gmail.com
            </p>
            {/* <p className="text-gray-600">appointments@surakshaeye.org</p> */}
          </div>
        </div>

        <div className="flex items-start">
          <MapPin className="h-6 w-6 text-cyan-600 mr-4 mt-1" />
          <div>
            <h3 className="font-medium text-gray-800 mb-1">Address</h3>
            <p className="text-gray-600">
              Mollar Gate, Rampur, Santoshpur, Maheshtala,
              <br /> West Bengal, Kolkata, India, West Bengal
            </p>
          </div>
        </div>

        <div className="flex items-start">
          <Clock className="h-6 w-6 text-cyan-600 mr-4 mt-1" />
          <div>
            <h3 className="font-medium text-gray-800 mb-1">Opening Hours</h3>
            <div className="text-gray-600">
              <div className="grid grid-cols-2 gap-0">
                <p>Monday to Friday:</p>
                <p>9:00 AM - 6:00 PM</p>
                <p>Saturday:</p>
                <p>9:00 AM - 4:00 PM</p>
                <p>Sunday:</p>
                <p>Closed</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-gray-100">
        <h3 className="font-medium text-gray-800 mb-4">Emergency Contact</h3>
        <div className="bg-orange-50 border border-orange-100 rounded-md p-4">
          <p className="text-orange-800">
            For eye emergencies, please call our 24/7 emergency line:
          </p>
          <a
            href="tel:+919876543210"
            className="text-lg font-bold text-orange-800 mt-1 block"
          >
            +91 98765 43210
          </a>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;
