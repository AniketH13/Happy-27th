'use client';
import { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { audioSynth } from '../lib/audioSynth';

export default function CakeCeremony() {
  const [candles, setCandles] = useState([true, true, true, true, true]);
  const [isMicActive, setIsMicActive] = useState(false);
  const audioStreamRef = useRef(null);
  const micAnimRef = useRef(null);

  const litCount = candles.filter(Boolean).length;

  const extinguishCandle = (index) => {
    if (!candles[index]) return;
    audioSynth.playBlowSound();

    setCandles((prev) => {
      const updated = [...prev];
      updated[index] = false;

      const remaining = updated.filter(Boolean).length;
      if (remaining === 0) {
        // All candles blown out! Trigger celebration confetti and sound
        triggerConfettiBurst();
        audioSynth.playGiftFanfare();
      }

      return updated;
    });
  };

  const blowAllCandles = () => {
    audioSynth.playBlowSound();
    setCandles([false, false, false, false, false]);
    triggerConfettiBurst();
    audioSynth.playGiftFanfare();
  };

  const relightCandles = () => {
    setCandles([true, true, true, true, true]);
  };

  const triggerConfettiBurst = () => {
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#fbbf24', '#f472b6', '#00f0ff', '#34d399', '#ec4899'],
    });
  };

  // Toggle Microphone Blow Detection
  const toggleMicrophone = async () => {
    if (isMicActive) {
      stopMicrophone();
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioStreamRef.current = stream;
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const analyzer = audioCtx.createAnalyser();
      const source = audioCtx.createMediaStreamSource(stream);
      source.connect(analyzer);
      analyzer.fftSize = 256;
      const dataArray = new Uint8Array(analyzer.frequencyBinCount);

      setIsMicActive(true);

      const checkVolume = () => {
        analyzer.getByteFrequencyData(dataArray);
        const average = dataArray.reduce((a, b) => a + b, 0) / dataArray.length;

        // Threshold for blowing sound
        if (average > 45) {
          extinguishRandomCandle();
        }

        if (audioStreamRef.current) {
          micAnimRef.current = requestAnimationFrame(checkVolume);
        }
      };

      checkVolume();
    } catch (err) {
      alert('Microphone access denied or unavailable. You can click on candles to blow them out!');
      setIsMicActive(false);
    }
  };

  const stopMicrophone = () => {
    if (audioStreamRef.current) {
      audioStreamRef.current.getTracks().forEach((t) => t.stop());
      audioStreamRef.current = null;
    }
    if (micAnimRef.current) {
      cancelAnimationFrame(micAnimRef.current);
    }
    setIsMicActive(false);
  };

  const extinguishRandomCandle = () => {
    setCandles((prev) => {
      const litIndices = prev.map((isLit, idx) => (isLit ? idx : null)).filter((val) => val !== null);
      if (litIndices.length === 0) return prev;

      const randomIdx = litIndices[Math.floor(Math.random() * litIndices.length)];
      audioSynth.playBlowSound();

      const updated = [...prev];
      updated[randomIdx] = false;

      if (updated.filter(Boolean).length === 0) {
        triggerConfettiBurst();
        audioSynth.playGiftFanfare();
      }

      return updated;
    });
  };

  useEffect(() => {
    return () => stopMicrophone();
  }, []);

  return (
    <section class="section-card cake-section" id="cake-section">
      <div class="section-header center">
        <span class="section-tag"><i class="fas fa-fire"></i> INTERACTIVE CEREMONY</span>
        <h2>Make a Wish & Blow the Candles 🎂</h2>
        <p>Click individual candles to blow them out, or use your microphone!</p>
      </div>

      <div class="cake-container">
        <div class="cake-wrapper">
          <div class="cake-plate"></div>
          <div class="cake-tier tier-bottom">
            <div class="frosting-drips"></div>
          </div>
          <div class="cake-tier tier-middle">
            <div class="frosting-drips"></div>
          </div>
          <div class="cake-tier tier-top">
            <div class="frosting-drips"></div>

            {/* Candles Container */}
            <div class="candles-grid">
              {candles.map((isLit, idx) => (
                <div
                  key={idx}
                  class="candle"
                  onClick={() => extinguishCandle(idx)}
                  title={isLit ? 'Click to blow out candle' : 'Candle extinguished'}
                >
                  <div class="wick"></div>
                  {isLit ? (
                    <div class="flame"></div>
                  ) : (
                    <div class="smoke"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div class="cake-controls">
        <button class="cake-btn" onClick={blowAllCandles}>
          <i class="fas fa-wind"></i> Blow All Candles
        </button>
        <button
          class={`cake-btn mic-btn ${isMicActive ? 'active' : ''}`}
          onClick={toggleMicrophone}
        >
          <i class="fas fa-microphone"></i>
          <span>{isMicActive ? 'Listening to Mic (Blow!)' : 'Blow into Mic'}</span>
        </button>
        <button class="cake-btn outline" onClick={relightCandles}>
          <i class="fas fa-redo"></i> Relight Candles
        </button>
      </div>

      <div class="wish-banner">
        {litCount > 0 ? (
          <span>🌟 {litCount} lit candle{litCount > 1 ? 's' : ''} remaining. Make a heartfelt wish!</span>
        ) : (
          <span>🎉 ALL CANDLES BLOWN OUT! YOUR WISH HAS BEEN SENT TO THE STARS! 🌟✨</span>
        )}
      </div>
    </section>
  );
}
