import React, { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import FeaturesSection from './components/FeaturesSection'
import FeelsShowcase from './components/FeelsShowcase'
import AnonymousSection from './components/AnonymousSection'
import ProductExperience from './components/ProductExperience'
import AppPreviewSection from './components/AppPreviewSection'
import CommunitySection from './components/CommunitySection'
import PrivacyTrust from './components/PrivacyTrust'
import FaqSection from './components/FaqSection'
import FinalCta from './components/FinalCta'
import SuggestionSection from './components/SuggestionSection'
import Footer from './components/Footer'
import DeveloperPage from './components/DeveloperPage'
import PrivacyPolicyPage from './components/PrivacyPolicyPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function LandingPage() {
  return (
    <div
      className="glorzen-landing-page"
      style={{ position: 'relative', width: '100%', minHeight: '100vh', backgroundColor: 'var(--bg-noir)' }}
    >
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <FeaturesSection />
        <FeelsShowcase />
        <AnonymousSection />
        <ProductExperience />
        <AppPreviewSection />
        <CommunitySection />
        <PrivacyTrust />
        <FaqSection />
        <FinalCta />
        <SuggestionSection />
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/developer" element={<DeveloperPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/privacy" element={<PrivacyPolicyPage />} />
        <Route path="*" element={<LandingPage />} />
      </Routes>
    </>
  )
}
