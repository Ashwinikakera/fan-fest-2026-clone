import { motion } from "framer-motion";
import About from "../components/About";
import Contact from "../components/Contact";
import Eligibility from "../components/Eligibility";
import Events from "../components/Events";
import FAQ from "../components/FAQ";
import Gallery from "../components/Gallery";
import Hero from "../components/Hero";
import RegistrationForm from "../components/RegistrationForm";
import Schedule from "../components/Schedule";
import Speakers from "../components/Speakers";
import Sponsors from "../components/Sponsors";
import { FormStatusProvider } from "../context/FormStatusContext";

export default function Home() {
  return (
    <FormStatusProvider>
      <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
        <Hero />
        <About />
        <Events />
        <Eligibility />
        <Gallery />
        <Schedule />
        <Speakers />
        <Sponsors />
        <RegistrationForm />
        <FAQ />
        <Contact />
      </motion.main>
    </FormStatusProvider>
  );
}
