import Layout from "@/components/layout/Layout.tsx";
import "@/index.css";
import About from "@/pages/About.tsx";
import Consultations from "@/pages/Consultations.tsx";
import Contact from "@/pages/Contact.tsx";
import Home from "@/pages/Home.tsx";
import { BrowserRouter, Route, Routes } from "react-router";

export default function AppRouter() {
  return (
    <BrowserRouter>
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
