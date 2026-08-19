import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustedPartners from "./components/TrustedPartners";
import ModernBeautifulSection from "./components/ModernBeautifulSection";

function App() {
  return (
    <div className="min-h-screen bg-white w-full flex flex-col justify-start items-center pb-12">
      <Navbar />
      <Hero />
      <TrustedPartners />
      <ModernBeautifulSection />
    </div>
  );
}

export default App;
