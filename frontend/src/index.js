import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import Homepage from "./landing-page/home/Homepage";
import Signup from "./landing-page/signup/Signup";
import Aboutpage from "./landing-page/about/Aboutpage";
import ProductsPage from "./landing-page/products/ProductsPage";
import PricingPage from "./landing-page/pricing/PricingPage";
import SupportPage from "./landing-page/support/SupportPage";

// before (problem)
import Navbar from './landing-page/Navbar';
import Footer from './landing-page/Footer';
import NotFound from "./landing-page/NotFound";

// after (if you don't use them)
 // remove those two lines



const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <BrowserRouter>
  <Navbar />
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/about" element={<Aboutpage />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/pricing" element={<PricingPage />} />
      <Route path="/support" element={<SupportPage />} />
       <Route path="*" element={<NotFound />} />
    </Routes>
      <Footer />
  </BrowserRouter>
);
