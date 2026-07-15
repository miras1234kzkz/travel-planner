import { useState, useRef, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SearchForm from "./components/SearchForm";
import PopularDestinations from "./components/PopularDestinations";
import WhyChooseUs from "./components/WhyChooseUs";
import ResultView from "./components/ResultView";
import Footer from "./components/Footer";
import { useLanguage } from "./context/LanguageContext";
import { getDestinationById } from "./i18n";

export default function App() {
  const { lang, vacationTypes } = useLanguage();
  const [result, setResult] = useState(null);
  const resultRef = useRef(null);

  function handleSearch({ country, days, travelers, typeKey }) {
    const destination = getDestinationById(lang, country);
    setResult({ destination, params: { days, travelers, typeKey, typeLabel: vacationTypes[typeKey] } });
  }

  function handleSelectFromCard(id) {
    const destination = getDestinationById(lang, id);
    const typeKey = destination.typeKeys[0];
    setResult({
      destination,
      params: { days: 5, travelers: 2, typeKey, typeLabel: vacationTypes[typeKey] },
    });
  }

  // Keep the currently shown result in sync with the active language.
  useEffect(() => {
    setResult((prev) => {
      if (!prev) return prev;
      const destination = getDestinationById(lang, prev.destination.id);
      return { destination, params: { ...prev.params, typeLabel: vacationTypes[prev.params.typeKey] } };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  useEffect(() => {
    if (result && resultRef.current) {
      resultRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result?.destination.id]);

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <Hero />
      <SearchForm onSearch={handleSearch} />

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
