'use client';
import { useState, useEffect } from 'react';
import EffectsCanvas from '../components/EffectsCanvas';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import CakeCeremony from '../components/CakeCeremony';
import GiftUnboxing from '../components/GiftUnboxing';
import BalloonMinigame from '../components/BalloonMinigame';
import MemoryGallery from '../components/MemoryGallery';
import WishesWall from '../components/WishesWall';
import CustomizerModal from '../components/CustomizerModal';

export default function Home() {
  const [name, setName] = useState('Anika');
  const [subtitle, setSubtitle] = useState(
    'May your day be filled with radiant joy, magical moments, unforgettable long drives, and endless laughter! ✨'
  );
  const [theme, setTheme] = useState('midnight');

  // Tomorrow's date in YYYY-MM-DD format (Current date is 2026-08-20, so tomorrow is 2026-08-21)
  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  const [date, setDate] = useState('2026-08-21');
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);

  // Read URL query parameters on load
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.has('name')) setName(params.get('name'));
      if (params.has('theme')) setTheme(params.get('theme'));
      if (params.has('date')) setDate(params.get('date'));
      else setDate(getTomorrowDate());
    }
  }, []);

  // Update data-theme on document root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handleSaveCustomization = (data) => {
    if (data.name) setName(data.name);
    if (data.subtitle) setSubtitle(data.subtitle);
    if (data.theme) setTheme(data.theme);
    if (data.date) setDate(data.date);
  };

  const handleShareClick = () => {
    setIsCustomizerOpen(true);
  };

  return (
    <>
      <EffectsCanvas />
      <Navbar
        currentTheme={theme}
        onThemeChange={(newTheme) => setTheme(newTheme)}
        onOpenCustomizer={() => setIsCustomizerOpen(true)}
      />

      <main class="main-container">
        <HeroSection name={name} subtitle={subtitle} targetDate={date} />
        <CakeCeremony />
        <GiftUnboxing />
        <BalloonMinigame />
        <MemoryGallery />
        <WishesWall />
      </main>

      <footer class="footer">
        <div class="footer-content">
          <p>Crafted with ✨ Magic & Celebration ✨ for Anika</p>
          <div class="footer-links">
            <button class="text-link" onClick={handleShareClick}>
              <i class="fas fa-share-alt"></i> Share This Customized Page
            </button>
          </div>
        </div>
      </footer>

      <CustomizerModal
        isOpen={isCustomizerOpen}
        onClose={() => setIsCustomizerOpen(false)}
        name={name}
        subtitle={subtitle}
        theme={theme}
        date={date}
        onSave={handleSaveCustomization}
      />
    </>
  );
}
