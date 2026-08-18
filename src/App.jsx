import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

function App() {
  return (
    <div className="min-h-screen bg-white w-full flex flex-col justify-start items-center pb-12">
      <Navbar />
      <Hero />
    </div>
  );
}

export default App;
