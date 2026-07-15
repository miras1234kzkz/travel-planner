import { useState, useRef, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SearchForm from "./components/SearchForm";
import PopularDestinations from "./components/PopularDestinations";
import WhyChooseUs from "./components/WhyChooseUs";
import ResultView from "./components/ResultView";
import Footer from "./components/Footer";
import { getDestinationById } from "./data/destinations";

export default function App() {
  const [result, setResult] = useState(null);
  const resultRef = useRef(null);
  const formRef = useRef(null);

  function handleSearch(params) {
    const destination = getDestinationById(params.country);
    setResult({ destination, params });
  }

  function handleSelectFromCard(id) {
    const destination = getDestinationById(id);
    setResult({
      destination,
      params: { country: id, budget: destination.budgetTier, days: 5, travelers: 2, type: destination.types[0] },
    });
  }

  useEffect(() => {
    if (result && resultRef.current) {
      resultRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [result]);

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <Hero />
      <div ref={formRef}>
        <SearchForm onSearch={handleSearch} />
      </div>

      {result && (
        <div ref={resultRef}>
          <ResultView destination={result.destination} params={result.params} />
        </div>
      )}

      <PopularDestinations onSelect={handleSelectFromCard} />
      <WhyChooseUs />
      <Footer />
    </div>
  );
}
