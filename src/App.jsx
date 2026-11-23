import { useEffect, useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AdoptionGuidePage from "./pages/AdoptionGuidePage";
import AvailablePetsPage from "./pages/AvailablePetsPage";
import ContactPage from "./pages/ContactPage";
import HomePage from "./pages/HomePage";

const pages = {
  home: HomePage,
  pets: AvailablePetsPage,
  guide: AdoptionGuidePage,
  contact: ContactPage,
};

export default function App() {
  const [currentPage, setCurrentPage] = useState(
    () => window.location.hash.slice(1) || "home",
  );
  const Page = pages[currentPage] || HomePage;

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(window.location.hash.slice(1) || "home");
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return (
    <>
      <Header currentPage={pages[currentPage] ? currentPage : "home"} />
      <Page />
      <Footer />
    </>
  );
}
