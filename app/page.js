"use client";

import Navbar from "./components/Navbar";
import Header from "./components/Header";
import About from "./components/About";
import Services from "./components/Services";
import Work from "./components/Work";   // ✅ default export fixed 
import Contact from "./components/Contact";
import FeedbackComments from "./components/FeedbackComments";
import Footer from "./components/Footer";

export default function Home() {
  

  return (
    <>
      <Navbar />
      <Header />
      <About />
      <Services />
      <Work />   {/* ✅ Works fine now */}
      <Contact />
      <FeedbackComments />
      <Footer />
    </>
  );
}