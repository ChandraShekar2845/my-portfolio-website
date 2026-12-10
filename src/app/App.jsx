import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense, useState } from 'react';
import Home from "../pages/Home";
import About from "../pages/About";
import AnimatedBackground from "../components/Background";
import Navbar from "../components/Navbar";
import Portofolio from "../pages/Portofolio";
import ContactPage from "../pages/Contact";
import WelcomeScreen from "../pages/WelcomeScreen";
import { AnimatePresence } from 'framer-motion';

const ProjectDetails = lazy(() => import("../components/ProjectDetail"));

const LandingPage = ({ showWelcome, setShowWelcome }) => {
  return (
    <>
      <AnimatePresence mode="wait">
        {showWelcome && (
          <WelcomeScreen onLoadingComplete={() => setShowWelcome(false)} />
        )}
      </AnimatePresence>

      {!showWelcome && (
        <>
          <Navbar />
          <AnimatedBackground />
          <Home />
          <About />
          <Portofolio />
          <ContactPage />
          <footer>
            <center>
              <hr className="my-3 border-gray-400 opacity-15 sm:mx-auto lg:my-6 text-center" />
              <span className="block text-sm pb-4 text-gray-500 text-center dark:text-gray-400">
                © 2025{" "}
                <a href="https://flowbite.com/" className="hover:underline">
                  Chandrashekar™
                </a>
                . All Rights Reserved.
              </span>
            </center>
          </footer>
        </>
      )}
    </>
  );
};

const ProjectPageLayout = () => (
  <>
    <ProjectDetails />
    <footer>
      <center>
        <hr className="my-3 border-gray-400 opacity-15 sm:mx-auto lg:my-6 text-center" />
        <span className="block text-sm pb-4 text-gray-500 text-center dark:text-gray-400">
          © 2025{" "}
          <a href="https://flowbite.com/" className="hover:underline">
            Chandrashekar™
          </a>
          . All Rights Reserved.
        </span>
      </center>
    </footer>
  </>
);

function App() {
  const [showWelcome, setShowWelcome] = useState(true);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage showWelcome={showWelcome} setShowWelcome={setShowWelcome} />} />
        <Route
          path="/project/:id"
          element={
            <Suspense
              fallback={
                <div
                  className="min-h-screen bg-[#030014] flex items-center justify-center"
                  role="status"
                  aria-label="Loading project page"
                >
                  <div className="w-16 h-16 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
                </div>
              }
            >
              <ProjectPageLayout />
            </Suspense>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;