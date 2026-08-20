'use client';
import { useState, useEffect } from 'react';

export default function CustomizerModal({
  isOpen,
  onClose,
  name,
  subtitle,
  theme,
  date,
  onSave,
}) {
  const [inputName, setInputName] = useState(name);
  const [inputSubtitle, setInputSubtitle] = useState(subtitle);
  const [inputTheme, setInputTheme] = useState(theme);
  const [inputDate, setInputDate] = useState(date);
  const [shareUrl, setShareUrl] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setInputName(name);
    setInputSubtitle(subtitle);
    setInputTheme(theme);
    setInputDate(date);
  }, [name, subtitle, theme, date]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.origin + window.location.pathname);
      url.searchParams.set('name', inputName || 'Alex');
      url.searchParams.set('theme', inputTheme || 'midnight');
      if (inputDate) url.searchParams.set('date', inputDate);
      setShareUrl(url.toString());
    }
  }, [inputName, inputTheme, inputDate]);

  if (!isOpen) return null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFormSave = () => {
    onSave({
      name: inputName,
      subtitle: inputSubtitle,
      theme: inputTheme,
      date: inputDate,
    });
    onClose();
  };

  const themes = [
    { key: 'midnight', label: 'Midnight Gold', class: 'midnight-prev' },
    { key: 'pastel', label: 'Pastel Bloom', class: 'pastel-prev' },
    { key: 'cyber', label: 'Cyber Neon', class: 'cyber-prev' },
    { key: 'emerald', label: 'Emerald Glam', class: 'emerald-prev' },
  ];

  return (
    <div class="modal-overlay active">
      <div class="modal-card">
        <div class="modal-header">
          <h3><i class="fas fa-sliders-h"></i> Personalize Celebration</h3>
          <button class="close-modal-btn" onClick={onClose}>&times;</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label>Birthday Person's Name</label>
            <input
              type="text"
              value={inputName}
              onChange={(e) => setInputName(e.target.value)}
              placeholder="Enter name..."
            />
          </div>

          <div class="form-group">
            <label>Custom Wish Subtitle</label>
            <textarea
              rows={2}
              value={inputSubtitle}
              onChange={(e) => setInputSubtitle(e.target.value)}
              placeholder="Write custom subtitle message..."
            />
          </div>

          <div class="form-group">
            <label>Theme Style</label>
            <div class="theme-select-grid">
              {themes.map((t) => (
                <button
                  key={t.key}
                  class={`theme-option ${inputTheme === t.key ? 'active' : ''}`}
                  onClick={() => setInputTheme(t.key)}
                >
                  <span class={`theme-preview ${t.class}`}></span>
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div class="form-group">
            <label>Birthday Date (For Countdown)</label>
            <input
              type="date"
              value={inputDate}
              onChange={(e) => setInputDate(e.target.value)}
            />
          </div>

          <div class="share-url-box">
            <label>Shareable Customized Link:</label>
            <div class="copy-url-group">
              <input type="text" value={shareUrl} readOnly />
              <button id="copy-url-btn" onClick={handleCopyLink}>
                <i class={`fas ${copied ? 'fa-check' : 'fa-copy'}`}></i> {copied ? 'Copied!' : 'Copy Link'}
              </button>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="action-btn primary full-width" onClick={handleFormSave}>
            <i class="fas fa-check-circle"></i> Save & Apply Magic
          </button>
        </div>
      </div>
    </div>
  );
}
