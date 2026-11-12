import { useEffect } from "react";
import Lenis from "lenis";
import { Routes, Route } from "react-router-dom";
import { TopBar } from "./components/TopBar";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { SplashLoader } from "./components/SplashLoader";
import { HomePage } from "./components/ourservice/HomePage";
import { SoftwareDevelopmentPage } from "./components/ourservice/SoftwareDevelopmentPage";
import { WebDevelopmentPage } from "./components/ourservice/WebDevelopmentPage";
import { CloudServicesPage } from "./components/ourservice/CloudServicesPage";
import { DatabaseServicesPage } from "./components/ourservice/DatabaseServicesPage";
import { BackupRecoveryPage } from "./components/ourservice/BackupRecoveryPage";
import { ITConsultingPage } from "./components/ourservice/ITConsultingPage";
import { AppDevelopmentPage } from "./components/ourservice/AppDevelopmentPage";
import { ContactPage } from "./components/ourservice/ContactPage";
import { AboutPage } from "./components/ourservice/AboutPage";
import { ScrollToTop } from "./components/ScrollToTop";
import { ScrollToTopHandler } from "./components/ScrollToTopHandler";
import { PrivacyPolicyPage } from "./components/PrivacyPolicyPage";

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <ScrollToTopHandler />
      <SplashLoader />
      <TopBar />
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/service/software-development" element={<SoftwareDevelopmentPage />} />
        <Route path="/service/web-development" element={<WebDevelopmentPage />} />
        <Route path="/service/cloud-services" element={<CloudServicesPage />} />
        <Route path="/service/database-services" element={<DatabaseServicesPage />} />
        <Route path="/service/backup-recovery" element={<BackupRecoveryPage />} />
        <Route path="/service/it-consulting-staffing" element={<ITConsultingPage />} />
        <Route path="/service/app-development" element={<AppDevelopmentPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
      </Routes>
      <Footer />
      <ScrollToTop />
    </div>
  )
}

export default App;
