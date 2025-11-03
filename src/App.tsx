import { Routes, Route } from "react-router-dom";
import WelcomePage from "./pages/WelcomePage";
import HeroVideoPage from "./pages/HeroVideoPage";
import ProjectsPage from "./pages/ProjectsPage";
import PricingContactPage from "./pages/PricingContactPage";
import Navigation from "./components/Navigation";

function App() {
  return (
    <>
      <Navigation />
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/hero" element={<HeroVideoPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/contact" element={<PricingContactPage />} />
      </Routes>
    </>
  );
}

export default App;