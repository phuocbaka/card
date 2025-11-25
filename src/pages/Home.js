import React from "react";
import CategorySection from "../components/CategorySection";
import "./Home.css";

const categories = [
  { name: "3D printing", icon: "📦" },
  { name: "Robotic fish", icon: "🐟" },
  { name: "Robot", icon: "🤖" },
  { name: "Translation", icon: "🈯" },
  { name: "Face recognition", icon: "😊" },
  { name: "ODR", icon: "📷" },
  { name: "Autopilot", icon: "🚗" },
  { name: "Panoramic view", icon: "🖼️" },
  { name: "Voice recognition", icon: "🔊" },
  { name: "Smart transportation", icon: "🚦" },
];
const categories1  = [
  { name: "3D printing1", icon: "📦" },
  { name: "Robotic fish2", icon: "🐟" },
  { name: "Robot3", icon: "🤖" },
  { name: "Translation4", icon: "🈯" },
  { name: "Face recognition5", icon: "😊" },
  { name: "ODR6", icon: "📷" },
  { name: "Autopilot7", icon: "🚗" },
  { name: "Panoramic view8", icon: "🖼️" },
  { name: "Voice recognition9", icon: "🔊" },
  { name: "Smart transportation10", icon: "🚦" },
];
const categories2  = [
  { name: "3D printing11", icon: "📦" },
  { name: "Robotic fish21", icon: "🐟" },
  { name: "Robot33", icon: "🤖" },
  { name: "Translation41", icon: "🈯" },
  { name: "Face recognition51", icon: "😊" },
  { name: "ODR61", icon: "📷" },
  { name: "Autopilot71", icon: "🚗" },
  { name: "Panoramic view81", icon: "🖼️" },
  { name: "Voice recognition91", icon: "🔊" },
  { name: "Smart transportation101", icon: "🚦" },
];

const Home = () => {
  return (
    <div className="home">
      <header className="header">
        <input type="text" placeholder="Search Product" className="search-bar" />
        <div className="profile-area">
          <div className="notification">🔔</div>
        </div>
      </header>

      <CategorySection
        title="Men's Fashion"
        categories={categories}
        label={{ text: "New", type: "new" }}
      />

      <CategorySection
        title="Women's Fashion"
        categories={categories1}
      />

      <CategorySection
        title="Babies & Toys"
        categories={categories2}
        label={{ text: "20% OFF", type: "discount" }}
      />


    </div>
  );
};

export default Home;
