import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import WhyTrueView from "@/components/WhyTrueView";
import Pricing from "@/components/Pricing";
import ProPlans from "@/components/ProPlans";
import { VoilaChat } from "@/components/VoilaChat";
import FreeTrial from "@/components/FreeTrial";
import Portfolio from "@/components/Portfolio";
import Footer from "@/components/Footer";
import About from "@/components/About";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <WhyTrueView />
      <HowItWorks />
      <Portfolio />
      <Pricing />
      <ProPlans />
      <VoilaChat />
      <FreeTrial />
      <About />
      <Footer />
    </div>
  );
};

export default Index;