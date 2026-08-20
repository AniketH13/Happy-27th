'use client';
import { useState } from 'react';
import { audioSynth } from '../lib/audioSynth';

export default function Navbar({ currentTheme, onThemeChange, onOpenCustomizer }) {
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);

  const handleAudioToggle = () => {
    const status = audioSynth.toggleMelody((playing) => setIsPlayingMusic(playing));
    setIsPlayingMusic(status);
  };

  const themes = ['midnight', 'pastel', 'cyber', 'emerald'];
  const handleCycleTheme = () => {
    const nextIdx = (themes.indexOf(currentTheme) + 1) % themes.length;
    onThemeChange(themes[nextIdx]);
  };

  return (
    <nav class="nav-bar">
      <div class="nav-brand">
        <span class="brand-sparkle">✨</span> ANIKA'S BIRTHDAY
      </div>
      <div class="nav-controls">
        <button
          class="control-btn"
          onClick={handleAudioToggle}
          title="Toggle Birthday Synth Music"
        >
          <i class={`fas ${isPlayingMusic ? 'fa-pause' : 'fa-music'}`}></i>
          <span class="btn-tooltip">{isPlayingMusic ? 'Playing Tune' : 'Play Synth Tune'}</span>
        </button>

        <button
          class="control-btn"
          onClick={handleCycleTheme}
          title="Cycle Theme Style"
        >
          <i class="fas fa-palette"></i>
        </button>

        <button
          class="control-btn primary-glow"
          onClick={onOpenCustomizer}
          title="Personalize Card"
        >
          <i class="fas fa-magic"></i>
          <span>Customize</span>
        </button>
      </div>
    </nav>
  );
}
