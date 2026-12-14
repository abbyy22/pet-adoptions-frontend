import { useEffect, useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AdoptionGuidePage from "./pages/AdoptionGuidePage";
import AvailablePetsPage from "./pages/AvailablePetsPage";
import ContactPage from "./pages/ContactPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import PetDetailPage from "./pages/PetDetailPage";
import PetsManager from "./components/PetsManager";

const pages = {
  home: HomePage,
  pets: AvailablePetsPage,
  guide: AdoptionGuidePage,
  contact: ContactPage,
  admin: PetsManager,
  login: LoginPage,
};

const pageTitles = {
  home: "Beranda",
  pets: "Katalog Adopsi",
  guide: "Panduan Adopsi",
  contact: "Pengajuan Adopsi",
  admin: "Kelola Data Hewan",
  login: "Masuk",
  detail: "Profil Hewan",
};

function readRoute() {
  const [path = "home", query = ""] = window.location.hash
    .slice(1)
    .split("?");
  const detail = path.match(/^pet\/(\d+)$/);
  return {
    page: detail ? "detail" : path,
    petId: detail?.[1] ?? "",
    query: new URLSearchParams(query),
  };
}

export default function App() {
  const [route, setRoute] = useState(readRoute);

  useEffect(() => {
    const handleHashChange = () => setRoute(readRoute());
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    if (route.page === "admin" && !localStorage.getItem("accessToken")) {
      window.location.hash = "#login";
    }
  }, [route.page]);

  useEffect(() => {
    document.title = `${pageTitles[route.page] ?? pageTitles.home} — PawHome`;
  }, [route.page]);

  const needsLogin =
    route.page === "admin" && !localStorage.getItem("accessToken");
  const Page = needsLogin ? LoginPage : pages[route.page] || HomePage;
  const activePage = route.page === "detail" ? "pets" : route.page;

  return (
    <>
      <Header currentPage={pages[activePage] ? activePage : "home"} />
      {route.page === "detail" ? (
        <PetDetailPage petId={route.petId} />
      ) : (
        <Page
          selectedPetId={route.query.get("petId") ?? ""}
          key={`${route.page}:${route.query.get("petId") ?? ""}`}
        />
      )}
      <Footer />
    </>
  );
}
