import { ReactNode } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

type ServiceCardProps = {
  title: string;
  description: string;
  icon: ReactNode;
  image: string;
  id: string;
};

const ServiceCard = ({
  title,
  description,
  icon,
  image,
  id,
}: ServiceCardProps) => {
  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true, margin: "-100px" }}
      className="bg-white rounded-lg overflow-hidden shadow-md"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-70"></div>
        <div className="absolute bottom-0 left-0 p-6">
          <h3 className="text-white text-xl font-bold">{title}</h3>
        </div>
      </div>

      <div className="p-6">
        <div className="bg-cyan-50 w-12 h-12 rounded-full flex items-center justify-center mb-4">
          {icon}
        </div>

        <p className="text-gray-700">{description}</p>

        <div className="mt-6 pt-6 border-t border-gray-100">
          <Link
            to="/services/free-eye-surgery"
            className="text-cyan-600 font-medium hover:text-cyan-700 transition-colors"
          >
            Learn more
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
