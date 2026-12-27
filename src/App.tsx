import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { ToastContainer } from './components/ToastContainer';
import { LoginModal } from './components/LoginModal';
import { SuccessAnimation } from './components/gamification/SuccessAnimation';
import { LandingPage } from './pages/LandingPage';
import { QuestAIPage } from './pages/QuestAIPage';
import { SharedInsurancePage } from './pages/SharedInsurancePage';
import { SecureVaultPage } from './pages/SecureVaultPage';
import { ClaimCarePage } from './pages/ClaimCarePage';
import { RewardsPage } from './pages/RewardsPage';
import { DashboardPage } from './pages/DashboardPage';
import { ExploreWorldPage } from './pages/ExploreWorldPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#FFFDF9]">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/quest-ai" element={<QuestAIPage />} />
              <Route path="/shared-insurance" element={<SharedInsurancePage />} />
              <Route path="/security" element={<SecureVaultPage />} />
              <Route path="/claims-ai" element={<ClaimCarePage />} />
              <Route path="/rewards" element={<RewardsPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/explore-world" element={<ExploreWorldPage />} />
            </Routes>
          </main>
          <Footer />
          <MobileBottomNav />
          <LoginModal />
          <SuccessAnimation />
          <ToastContainer />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
