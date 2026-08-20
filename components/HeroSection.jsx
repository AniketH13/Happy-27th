'use client';
import { useState, useEffect } from 'react';

export default function HeroSection({ name, subtitle, targetDate }) {
  const [timeLeft, setTimeLeft] = useState({ days: '00', hours: '00', mins: '00', secs: '00' });

  useEffect(() => {
    const updateCountdown = () => {
      const bday = new Date(targetDate || `${new Date().getFullYear()}-12-31`);
      const now = new Date();
      let diff = bday - now;

      if (diff < 0) {
        // Birthday is today or past in current year
        setTimeLeft({ days: '00', hours: '00', mins: '00', secs: '00' });
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / 1000 / 60) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      setTimeLeft({
        days: String(days).padStart(2, '0'),
        hours: String(hours).padStart(2, '0'),
        mins: String(mins).padStart(2, '0'),
        secs: String(secs).padStart(2, '0'),
      });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <section class="hero-section" id="hero">
      <div class="hero-badge">
        <span class="pulse-dot"></span>
        <span>CELEBRATING A SPECIAL DAY</span>
      </div>

      <h1 class="hero-title">
        Happy Birthday,<br />
        <span class="gradient-text-glow">{name}</span>! <span class="hero-emoji">🎉</span>
      </h1>

      <p class="hero-subtitle">{subtitle}</p>

      {/* Countdown Card */}
      <div class="countdown-card">
        <div class="countdown-header">
          <i class="fas fa-hourglass-half"></i> CELEBRATION COUNTER
        </div>
        <div class="countdown-grid">
          <div class="time-box">
            <span>{timeLeft.days}</span>
            <small>Days</small>
          </div>
          <div class="time-box">
            <span>{timeLeft.hours}</span>
            <small>Hours</small>
          </div>
          <div class="time-box">
            <span>{timeLeft.mins}</span>
            <small>Mins</small>
          </div>
          <div class="time-box">
            <span>{timeLeft.secs}</span>
            <small>Secs</small>
          </div>
        </div>
      </div>

      <div class="hero-actions">
        <a href="#cake-section" class="action-btn primary">
          <i class="fas fa-birthday-cake"></i> Blow Candles
        </a>
        <a href="#gifts-section" class="action-btn secondary">
          <i class="fas fa-gift"></i> Unbox Gifts
        </a>
        <a href="#balloons-section" class="action-btn outline">
          <i class="fas fa-paper-plane"></i> Pop Balloons
        </a>
      </div>
    </section>
  );
}
