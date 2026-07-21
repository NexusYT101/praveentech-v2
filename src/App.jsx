import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import WhyChoose from "./components/WhyChoose";
import Portfolio from "./components/Portfolio";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AIChat from "./components/AIChat";
import WhatsAppButton from "./components/WhatsAppButton";


function App() {

  return (

    <div className="bg-slate-950 text-white min-h-screen">


      <Navbar />

      <Hero />

      <Services />

      <WhyChoose />

      <Portfolio />

      <Pricing />

      <Testimonials />

      <FAQ />

      <Contact />

      <Footer />


      {/* Floating Features */}

      <AIChat />

      <WhatsAppButton />


    </div>

  );
}


export default App;