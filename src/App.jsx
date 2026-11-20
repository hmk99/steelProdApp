import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import Nav from "./Components/Nav";
import Footer from "./Components/Footer";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Services from "./Pages/Services";
import Products, { ProductDetail } from "./Pages/Products";
import CaseStudies from "./Pages/CaseStudies";
import Pricing from "./Pages/Pricing";
import Contact from "./Pages/Contact";

function App() {
  const [language, setLanguage] = useState(
    () => window.localStorage.getItem("steelworks-language") || "en",
  );

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const changeLanguage = (nextLanguage) => {
    window.localStorage.setItem("steelworks-language", nextLanguage);
    setLanguage(nextLanguage);
  };

  return (
    <BrowserRouter>
      <div className="App">
        <Nav language={language} onLanguageChange={changeLanguage} />
        <Routes>
          <Route path="/" element={<Home language={language} />} />
          <Route path="/about" element={<About language={language} />} />
          <Route path="/services" element={<Services language={language} />} />
          <Route path="/products" element={<Products language={language} />} />
          <Route path="/products/:productId" element={<ProductDetail language={language} />} />
          <Route
            path="/case-studies"
            element={<CaseStudies language={language} />}
          />
          <Route path="/pricing" element={<Pricing language={language} />} />
          <Route path="/contact" element={<Contact language={language} />} />
        </Routes>
        <Footer language={language} />
      </div>
    </BrowserRouter>
  );
}

export default App;
