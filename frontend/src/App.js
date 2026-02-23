import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Music from "@/components/Music";
import Tours from "@/components/Tours";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { Toaster } from "@/components/ui/sonner";
import { artistData } from "@/mock";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Navigation artistName={artistData.name} />
      <Hero data={artistData} />
      <About data={artistData} />
      <Music data={artistData} />
      <Tours data={artistData} />
      <Contact />
      <Footer data={artistData} />
      <Toaster />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
