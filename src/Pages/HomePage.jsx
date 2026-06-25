import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Stats from "../components/stats";
import Services from "../components/service";
import HowItWorks from "../components/HowItWorks";
import Reviews from "../components/Reviews";
import Action from "../components/Action";
import Footer from "../components/Footer";

const revealProps = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.8 },
};

function HomePage() {
  return (
    <>
      <Navbar />

      <motion.div {...revealProps}>
        <Hero />
      </motion.div>

      <motion.div {...revealProps}>
        <Stats />
      </motion.div>

      <motion.div {...revealProps}>
        <Services />
      </motion.div>

      <motion.div {...revealProps}>
        <HowItWorks />
      </motion.div>

      <motion.div {...revealProps}>
        <Reviews />
      </motion.div>

      <motion.div {...revealProps}>
        <Action />
      </motion.div>

      <motion.div {...revealProps}>
        <Footer />
      </motion.div>
    </>
  );
}

export default HomePage;