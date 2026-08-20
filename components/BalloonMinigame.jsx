'use client';
import { useState, useEffect } from 'react';
import { audioSynth } from '../lib/audioSynth';

const wishesList = [
  'May all your dreams take flight! 🎈',
  'Another year bolder & brighter! 🚀',
  'Shine bright like gold! ✨',
  'Endless laughter & sweet moments! 🍰',
  'Stay awesome always! 🌟',
  'Sending oceans of happiness! 🌊',
  'Cheers to your best year yet! 🥂',
];

const balloonColors = ['#f472b6', '#fbbf24', '#38bdf8', '#c084fc', '#4ade80', '#fb7185'];

export default function BalloonMinigame() {
  const [balloons, setBalloons] = useState([]);
  const [poppedCount, setPoppedCount] = useState(0);
  const [floatingTexts, setFloatingTexts] = useState([]);

  const spawnBalloons = (count = 5) => {
    const newBalloons = Array.from({ length: count }, (_, i) => ({
      id: Date.now() + i + Math.random(),
      left: Math.floor(Math.random() * 80) + 10,
      color: balloonColors[Math.floor(Math.random() * balloonColors.length)],
      speed: (Math.random() * 3 + 4).toFixed(1),
    }));
    setBalloons((prev) => [...prev, ...newBalloons]);
  };

  useEffect(() => {
    spawnBalloons(6);
  }, []);

  const popBalloon = (id, e) => {
    audioSynth.playPopSound();
    setBalloons((prev) => prev.filter((b) => b.id !== id));
    setPoppedCount((c) => c + 1);

    // Floating wish text effect at click location
    const rect = e.currentTarget.getBoundingClientRect();
    const wishText = wishesList[Math.floor(Math.random() * wishesList.length)];

    const textEffect = {
      id: Date.now() + Math.random(),
      text: wishText,
      left: e.clientX - 100,
      top: e.clientY - 40,
    };

    setFloatingTexts((prev) => [...prev, textEffect]);

    setTimeout(() => {
      setFloatingTexts((prev) => prev.filter((t) => t.id !== textEffect.id));
    }, 1200);
  };

  return (
    <section class="section-card balloons-section" id="balloons-section">
      <div class="section-header center">
        <span class="section-tag"><i class="fas fa-gamepad"></i> INTERACTIVE MINIGAME</span>
        <h2>Pop the Floating Wishes 🎈</h2>
        <p>Click floating balloons to burst them open and uncover hidden positive wishes!</p>
      </div>

      <div class="balloon-arena-wrapper">
        <div class="balloon-stats">
          <div><i class="fas fa-star text-gold"></i> Wishes Popped: <span class="text-gold">{poppedCount}</span></div>
          <button class="small-btn" onClick={() => spawnBalloons(4)}>
            <i class="fas fa-plus"></i> Launch More Balloons
          </button>
        </div>

        <div class="balloon-arena">
          {balloons.map((b) => (
            <div
              key={b.id}
              class="floating-balloon"
              style={{
                left: `${b.left}%`,
                backgroundColor: b.color,
                animationDuration: `${b.speed}s`,
              }}
              onClick={(e) => popBalloon(b.id, e)}
            />
          ))}

          {floatingTexts.map((ft) => (
            <div
              key={ft.id}
              class="pop-text-effect"
              style={{ left: `${ft.left}px`, top: `${ft.top}px` }}
            >
              {ft.text}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
