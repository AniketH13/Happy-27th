'use client';
import { useState } from 'react';
import confetti from 'canvas-confetti';
import { audioSynth } from '../lib/audioSynth';

const giftRewards = [
  {
    id: 1,
    icon: '☕',
    title: 'Coffee Date',
    desc: 'Good for a cozy, heartwarming coffee date at your absolute favorite cafe, with delicious pastries and great conversations!',
    code: 'BDAY-COFFEE-DATE',
  },
  {
    id: 2,
    icon: '🚗✨',
    title: 'Long Drive Under the Stars',
    desc: 'Redeemable for a scenic late-night long drive with your favorite playlist, wind in your hair, and starlit city views!',
    code: 'BDAY-LONG-DRIVE',
  },
  {
    id: 3,
    icon: '❓',
    title: 'Top Secret Mystery Surprise!',
    desc: 'A super special mystery surprise waiting just for you! Keep guessing... to be revealed on the big day! 🤫✨',
    code: 'BDAY-SECRET-SURPRISE',
  },
];

export default function GiftUnboxing() {
  const [activeGift, setActiveGift] = useState(null);

  const openGift = (gift) => {
    audioSynth.playGiftFanfare();
    confetti({
      particleCount: 90,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#fbbf24', '#f472b6', '#00f0ff', '#34d399'],
    });
    setActiveGift(gift);
  };

  return (
    <section class="section-card gifts-section" id="gifts-section">
      <div class="section-header">
        <span class="section-tag"><i class="fas fa-gift"></i> VIRTUAL UNBOXING</span>
        <h2>Surprise Gift Boxes 🎁</h2>
        <p>Tap a gift box to unwrap Anika's special birthday rewards and secret surprises!</p>
      </div>

      <div class="gifts-grid">
        {giftRewards.map((gift) => (
          <div
            key={gift.id}
            class="gift-box-card"
            onClick={() => openGift(gift)}
          >
            <div class="gift-3d">
              <div class="gift-lid">
                <div class="gift-bow"></div>
              </div>
              <div class="gift-body">
                <span class="gift-number">{gift.icon === '❓' ? '❓' : `0${gift.id}`}</span>
              </div>
            </div>
            <div class="gift-label">{gift.title}</div>
          </div>
        ))}
      </div>

      {/* Gift Modal */}
      {activeGift && (
        <div class="modal-overlay active">
          <div class="modal-card reward-card">
            <div class="modal-header">
              <h3>🎉 Surprise Unlocked!</h3>
              <button class="close-modal-btn" onClick={() => setActiveGift(null)}>&times;</button>
            </div>
            <div class="modal-body center">
              <div class="reward-icon-wrapper">{activeGift.icon}</div>
              <h2>{activeGift.title}</h2>
              <p>{activeGift.desc}</p>
              <div class="reward-code-box">
                <code>{activeGift.code}</code>
              </div>
            </div>
            <div class="modal-footer">
              <button class="action-btn primary full-width" onClick={() => setActiveGift(null)}>
                <i class="fas fa-heart"></i> Claim Gift!
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
