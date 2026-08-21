import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustedPartners from "./components/TrustedPartners";
import Destinations from "./components/Destinations";
import UmrahPackages from "./components/UmrahPackages";
import SpecialOffers from "./components/SpecialOffers";
import InternationalTours from "./components/InternationalTours";
import PromoOffer from "./components/PromoOffer";

function App() {
  return (
    <div className="min-h-screen bg-white w-full flex flex-col justify-start items-center pb-12 overflow-x-hidden">
      <Navbar />
      <Hero />
      <TrustedPartners />
      <Destinations />
      <UmrahPackages />

      <InternationalTours />
      <SpecialOffers />
      <PromoOffer />
    </div>
  );
}

export default App;
