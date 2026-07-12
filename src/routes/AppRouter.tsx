import Layout from "@/components/layout/Layout.tsx";
import "@/index.css";
import About from "@/pages/About.tsx";
import Consultations from "@/pages/Consultations.tsx";
import Contact from "@/pages/Contact.tsx";
import Home from "@/pages/Home.tsx";
import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function AppRouter() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="a-propos" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="consultations" element={<Consultations />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
