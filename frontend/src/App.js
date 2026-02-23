import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "@/components/crypto/Header";
import Banner from "@/components/crypto/Banner";
import NewsCard from "@/components/crypto/NewsCard";
import QuickActions from "@/components/crypto/QuickActions";
import FeaturedCrypto from "@/components/crypto/FeaturedCrypto";
import TradingList from "@/components/crypto/TradingList";
import BottomNav from "@/components/crypto/BottomNav";
import { cryptoData } from "@/cryptoMock";

const Home = () => {
  return (
    <div className="min-h-screen bg-[#1a2332]">
      <Header />
      <Banner />
      <NewsCard headline={cryptoData.newsHeadline} />
      <QuickActions actions={cryptoData.quickActions} />
      <FeaturedCrypto cryptos={cryptoData.featured} />
      <TradingList pairs={cryptoData.tradingPairs} />
      <BottomNav />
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
