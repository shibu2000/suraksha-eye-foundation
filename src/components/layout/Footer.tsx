import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Twitter,
  Mail,
  Phone,
  MapPin,
  Eye,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-cyan-900 text-white pt-12 pb-6">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and About */}
          <div>
            <Link to="/" className="flex items-center mb-4">
              <Eye className="h-8 w-8 text-white" />
              <div className="ml-2">
                <h3 className="font-bold text-xl text-white">Suraksha</h3>
                <p className="text-xs text-cyan-200">Eye Foundation</p>
              </div>
            </Link>
            <p className="text-sm text-cyan-100 mb-4">
              Providing free eye care services to those in need since 2021. Our
              mission is to eliminate preventable blindness and provide quality
              eye care to all.
            </p>
            <div className="flex space-x-4 mt-4">
              <a
                href="https://www.facebook.com/share/18gvpsebQr"
                target="_blank"
                className="text-cyan-200 hover:text-white transition"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://www.instagram.com/suraksha_eye_foundation?igsh=MW04ZjJodTFrY3BtZA=="
                target="_blank"
                className="text-cyan-200 hover:text-white transition"
              >
                <Instagram size={20} />
              </a>
              {/* <a href="#" className="text-cyan-200 hover:text-white transition">
                <Twitter size={20} />
              </a> */}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/about"
                  className="text-cyan-200 hover:text-white transition text-sm"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-cyan-200 hover:text-white transition text-sm"
                >
                  Our Services
                </Link>
              </li>
              {/* <li>
                <Link
                  to="/eye-camps"
                  className="text-cyan-200 hover:text-white transition text-sm"
                >
                  Eye Camps
                </Link>
              </li> */}
              <li>
                <Link
                  to="/testimonials"
                  className="text-cyan-200 hover:text-white transition text-sm"
                >
                  Testimonials
                </Link>
              </li>
              <li>
                <Link
                  to="/faq"
                  className="text-cyan-200 hover:text-white transition text-sm"
                >
                  FAQs
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-cyan-200 hover:text-white transition text-sm"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">
              Our Services
            </h3>
            <ul className="space-y-2">
              <li className="text-cyan-200 text-sm">
                Painless Cataract Surgery
              </li>
              <li className="text-cyan-200 text-sm">Free Eye Checkups</li>
              <li className="text-cyan-200 text-sm">Glaucoma Treatment</li>
              <li className="text-cyan-200 text-sm">Retina Treatment</li>
              <li className="text-cyan-200 text-sm">Pediatric Eye Care</li>
              <li className="text-cyan-200 text-sm">LASIK Surgery</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">
              Contact Us
            </h3>
            <div className="space-y-3">
              {/* <div className="flex items-start">
                <MapPin className="h-5 w-5 text-cyan-200 mr-2 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-cyan-100">
                  {import.meta.env.VITE_ADDRESS}
                </p>
              </div> */}
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-cyan-200 mr-2 flex-shrink-0" />
                <p className="text-sm text-cyan-100">
                  +91 7003938391 / +91 6290341500
                </p>
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-cyan-200 mr-2 flex-shrink-0" />
                <p className="text-sm text-cyan-100">
                  surakshaeyefoundation01@gmail.com
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-cyan-800 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-xs text-cyan-300 text-center md:text-left">
              &copy; {new Date().getFullYear()} Suraksha Eye Foundation. All
              rights reserved. <br className="block md:hidden" />
            </p>
            <p className="text-xs text-cyan-300 text-center md:text-left">
              <span className="text-cyan-400"> Developed by </span>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white text-cyan-200 underline transition"
              >
                Techshift Technology
              </a>
            </p>

            <div className="mt-4 md:mt-0">
              <ul className="flex space-x-4 text-xs text-cyan-300">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Cookie Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
