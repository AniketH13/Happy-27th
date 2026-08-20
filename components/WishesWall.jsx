'use client';
import { useState } from 'react';

const initialNotes = [];

export default function WishesWall() {
  const [notes, setNotes] = useState(initialNotes);
  const [sender, setSender] = useState('');
  const [text, setText] = useState('');
  const [selectedColor, setSelectedColor] = useState('yellow');

  const handleAddWish = (e) => {
    e.preventDefault();
    if (!sender.trim() || !text.trim()) return;

    const newNote = {
      id: Date.now(),
      sender: sender.trim(),
      text: text.trim(),
      color: selectedColor,
    };

    setNotes([newNote, ...notes]);
    setSender('');
    setText('');
  };

  return (
    <section class="section-card wish-wall-section" id="wish-wall-section">
      <div class="section-header">
        <span class="section-tag"><i class="fas fa-sticky-note"></i> CELEBRATION WALL</span>
        <h2>Anika's Birthday Wishes Wall 💌</h2>
        <p>Leave your custom birthday message or blessings on Anika's celebration wall!</p>
      </div>

      <div class="wish-wall-layout">
        {/* Wish Form */}
        <div class="wish-form-card">
          <h3><i class="fas fa-pen-fancy"></i> Post a Message</h3>
          <form onSubmit={handleAddWish}>
            <div class="form-group">
              <label>Your Name</label>
              <input
                type="text"
                value={sender}
                onChange={(e) => setSender(e.target.value)}
                placeholder="e.g. Sam"
                required
                maxLength={30}
              />
            </div>
            <div class="form-group">
              <label>Your Birthday Wish</label>
              <textarea
                rows={3}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Write something sweet or funny for Anika..."
                required
                maxLength={200}
              />
            </div>
            <div class="form-group">
              <label>Sticky Note Color</label>
              <div class="color-picker-grid">
                {['yellow', 'pink', 'blue', 'purple', 'green'].map((color) => (
                  <label
                    key={color}
                    class={`color-chip ${color} ${selectedColor === color ? 'active' : ''}`}
                    onClick={() => setSelectedColor(color)}
                  >
                    <input
                      type="radio"
                      name="note-color"
                      value={color}
                      checked={selectedColor === color}
                      onChange={() => setSelectedColor(color)}
                    />
                  </label>
                ))}
              </div>
            </div>
            <button type="submit" class="submit-wish-btn">
              <i class="fas fa-paper-plane"></i> Stick Message
            </button>
          </form>
        </div>

        {/* Sticky Notes Grid */}
        <div class="notes-grid">
          {notes.length === 0 ? (
            <div class="empty-wall-message">
              <i class="fas fa-magic text-gold"></i>
              <p>Be the first to stick a special birthday message for Anika above! ✨</p>
            </div>
          ) : (
            notes.map((note) => (
              <div key={note.id} class={`sticky-note note-${note.color}`}>
                <div class="note-pin"><i class="fas fa-thumbtack"></i></div>
                <p class="note-content">"{note.text}"</p>
                <div class="note-footer">— {note.sender}</div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
