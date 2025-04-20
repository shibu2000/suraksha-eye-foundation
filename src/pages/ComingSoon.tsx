import { motion } from "framer-motion";

const ComingSoon = () => {
  return (
    <section className="pt-24 pb-16 px-24 bg-cyan-700 text-white text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-4xl md:text-6xl font-bold mb-6">
          Coming Soon...
        </div>

        <p className="text-lg text-cyan-200 mb-6">
          We are excited to announce that we are working on something special
          for the community!
        </p>

        <p className="text-sm text-cyan-100 mb-4">
          At Suraksha Eye Foundation, our mission is to provide quality eye care
          to everyone in need. We're expanding our efforts to reach more people
          and make a greater impact. Stay tuned for updates on our new
          initiatives!
        </p>

        <div className="mt-8">
          <p className="text-sm text-cyan-200">
            Thank you for your support. Together, we can help improve lives and
            bring clear vision to those who need it the most.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default ComingSoon;
