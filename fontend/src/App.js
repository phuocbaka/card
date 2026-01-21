import React from "react";
import Home from "./pages/Home";
import CategoryDetail from "./pages/CategoryDetail";
import CardSlider from "./pages/CardSlider";
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import "./App.css";
import MatchCard from "./pages/MatchCard";
import SlotMachine from "./pages/SlotMachine";
import JapaneseQuiz from "./pages/JapaneseQuiz";
import QuizBoard from "./components/QuizBoard";
import KanjiBoard from "./components/KanjiBoard";
import MangaDialog from "./components/MangaDialog";
import Login from "./components/Login";
import Admin from "./pages/Admin/Admin";
import AdminUsers from "./pages/Admin/AdminUser";
import AdminLogin from "./pages/Admin/AdminLogin";
import AdminDashboard from "./pages/Admin/AdminDashboard";

/* ======================
   ANIMATED ROUTES
====================== */
function AnimatedRoutes() {
  const location = useLocation();

  return (
    <div className="app-container">
      <div className="content-wrapper">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>

            {/* ===== USER ===== */}
            <Route path="/" element={<Home />} />
            <Route path="/detail/:id" element={<CategoryDetail />} />
            <Route path="/cardslider" element={<CardSlider />} />
            <Route path="/matchcard" element={<MatchCard />} />
            <Route path="/slotmachine" element={<SlotMachine />} />
            <Route path="/japanesequiz" element={<JapaneseQuiz />} />
            <Route path="/quizboard" element={<QuizBoard />} />
            <Route path="/kanjiboard" element={<KanjiBoard />} />
            <Route path="/mangadialog" element={<MangaDialog />} />
            <Route path="/login" element={<Login />} />

            {/* ===== ADMIN ===== */}
            <Route path="/admin/login" element={<AdminLogin />} />

            {/* ADMIN LAYOUT */}
            <Route path="/admin" element={<Admin />}>
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="users" element={<AdminUsers />} />
            </Route>

          </Routes>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ======================
   APP ROOT
====================== */
function App() {
  return (
    <Router>
      <AnimatedRoutes />
    </Router>
  );
}

export default App;
