import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustedPartners from "./components/TrustedPartners";
import Destinations from "./components/Destinations";
import UmrahPackages from "./components/UmrahPackages";
import PromoOffer from "./components/PromoOffer";
import InternationalTours from "./components/InternationalTours";

function App() {
  return (
    <div className="min-h-screen bg-white w-full flex flex-col justify-start items-center pb-12">
      <Navbar />
      <Hero />
      <TrustedPartners />
      <Destinations />
      <UmrahPackages />
      <InternationalTours />

      <PromoOffer />
    </div>
  );
}

export default App;
