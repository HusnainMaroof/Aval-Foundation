import React from "react";
import "./globals.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Calender from "./pages/Calender";
import AboutUs from "./pages/AboutUs";
import { ContectUs } from "./pages/ContectUs";
const App = () => {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/calendar" element={<Calender />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/contact-us" element={<ContectUs />} />
        </Routes>
      </Router>
    </>
  );
};

export default App;
