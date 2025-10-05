import { useState } from "react";
import { Header } from "./components/Header";
import { HeroCarousel } from "./components/HeroCarousel";
import { MainNavigation } from "./components/MainNavigation";
import { NewsPage } from "./components/NewsPage";
import { UDGTVPage } from "./components/UDGTVPage";
import { RadioPage } from "./components/RadioPage";
import { PodcastPage } from "./components/PodcastPage";
import { ContactPage } from "./components/ContactPage";
import { ReportsPage } from "./components/ReportsPage";
import { DirectoryPage } from "./components/DirectoryPage";
import { DefensoriaPage } from "./components/DefensoriaPage";
import { Footer } from "./components/Footer";
import { AboutUs } from "./components/AboutUs";
import { AdSpace } from "./components/AdSpace";

type PageType = "home" | "noticias" | "udgtv" | "radio" | "podcast" | "contacto" | "informes" | "directorio" | "defensoria";

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>("home");
  const [currentSubPath, setCurrentSubPath] = useState<string>("");

  const handleNavigation = (page: PageType, subpath?: string) => {
    setCurrentPage(page);
    setCurrentSubPath(subpath || "");
  };

  const renderPage = () => {
    switch (currentPage) {
      case "noticias":
        return <NewsPage subPath={currentSubPath} />;
      case "udgtv":
        return <UDGTVPage />;
      case "radio":
        return <RadioPage subPath={currentSubPath} onNavigate={handleNavigation} />;
      case "podcast":
        return <PodcastPage />;
      case "contacto":
        return <ContactPage />;
      case "informes":
        return <ReportsPage />;
      case "directorio":
        return <DirectoryPage subPath={currentSubPath} />;
      case "defensoria":
        return <DefensoriaPage />;
      case "home":
      default:
        return <HomePage />;
    }
  };

  const HomePage = () => (
    <div className="min-h-screen bg-gray-100">
      {/* Main content */}
      <main className="container mx-auto px-6 py-12">
        {/* Hero carousel section */}
        <section className="mb-16">
          <HeroCarousel />
        </section>
        
        {/* Main navigation cards */}
        <section className="mb-16">
          <MainNavigation onNavigate={handleNavigation} />
        </section>
        
        {/* Ad Space - Bottom Banner */}
        <section className="mb-12">
          <AdSpace variant="horizontal" size="small" location="Inicio - Inferior" />
        </section>
      </main>

      {/* Footer section */}
      <Footer variant="green" onNavigate={handleNavigation} />
    </div>
  );

  return (
    <div className="min-h-screen">
      {/* Header with navigation */}
      <Header currentPage={currentPage} onNavigate={handleNavigation} />
      
      {/* Render current page */}
      {renderPage()}
    </div>
  );
}