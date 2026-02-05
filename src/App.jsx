import React, { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster } from "sonner";
import ButtonGradient from "./assets/svg/ButtonGradient";
import ScrollHandler from "./Components/common/ScrollHandler";
import Footer from "./Components/Footer";
import Header from "./Components/Header";
import CallToAction from "./Components/home/CallToAction";
import Speakers from "./screens/Speakers";
import Sponsors from "./screens/Sponsors";

// Lazy load components
const Home = lazy(() => import("./screens/Home"));
const Gallery = lazy(() => import("./screens/Gallery"));
const Agenda = lazy(() => import("./screens/Agenda"));
const BookNow = lazy(() => import("./screens/BookNow"));
const Contact = lazy(() => import("./screens/Contact"));
const ThankYou = lazy(() => import("./screens/ThankYou"));

// Loading component
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[60vh]">
    <div className="w-16 h-16 border-4 border-n-6 border-t-color-1 rounded-full animate-spin"></div>
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <Toaster richColors theme="dark" />
      <ButtonGradient />
      <ScrollHandler />
      <Header />

      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/agenda" element={<Agenda />} />
          <Route path="/book-now" element={<BookNow />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="/speakers" element={<Speakers />} />
          <Route path="/sponsors" element={<Sponsors />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </Suspense>

      <CallToAction />
      <Footer />
    </BrowserRouter>
  );
}
