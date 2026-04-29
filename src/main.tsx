import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import "./index.css";
import About from "./pages/About.tsx";
import Consultations from "./pages/Consultations.tsx";
import Contact from "./pages/Contact.tsx";
import Home from "./pages/Home.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route index element={<Home />} />
        <Route path="a-propos" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="consultations" element={<Consultations />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
