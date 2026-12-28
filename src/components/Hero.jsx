import { motion } from "framer-motion";
import basketImg from "../assets/basket.png";

function Hero() {
  return (
    <section
      id="home"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 grid grid-cols-1 md:grid-cols-2 items-center gap-10"
    >
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-6 text-center md:text-left"
      >
        <span className="inline-block px-4 py-1.5 rounded-full bg-orange-100 text-[#F97316] font-semibold text-xs sm:text-sm tracking-wide">
          Export Best Quality...
        </span>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-slate-900 dark:text-white">
          Tasty Organic <span className="text-[#F97316]">Fruits &amp; Veggies</span> In Your City
        </h1>

        <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg max-w-xl mx-auto md:mx-0">
          Farm-fresh, hand-picked organic produce delivered straight to your doorstep with guaranteed quality and freshness every day.
        </p>

        <div className="flex justify-center md:justify-start">
          <motion.a
            href="#process"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#F97316] to-amber-500 text-white font-bold shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition"
          >
            Shop Now
          </motion.a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="flex justify-center"
      >
        <img
          src={basketImg}
          alt="Fresh Organic Fruits & Veggies Basket"
          className="w-72 sm:w-96 lg:w-[460px] object-contain drop-shadow-2xl animate-float"
        />
      </motion.div>
    </section>
  );
}

export default Hero;
