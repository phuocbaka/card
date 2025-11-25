import React from "react";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import CategoryDetail from "./pages/CategoryDetail";
import CardSlider from "./pages/CardSlider";
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import "./App.css";
import MatchCard from "./pages/MatchCard";

function AnimatedRoutes() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="app-container">
      {/* Sidebar luôn hiển thị */}
<Sidebar />
      
      {/* Home luôn render */}
      <div className="content-wrapper">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/" element={<Sidebar />} />
          <Route path="/detail/:id" element={<CategoryDetail />} />
          <Route path="/cardslider" element={<CardSlider />} />
          <Route path="/matchcard" element={<MatchCard />} />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AnimatedRoutes />
    </Router>
  );
}

export default App;
