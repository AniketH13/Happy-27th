'use client';

export default function MemoryGallery() {
  return (
    <section class="section-card memory-section" id="memory-section">
      <div class="section-header center">
        <span class="section-tag"><i class="fas fa-camera-retro"></i> MEMORY GALLERY</span>
        <h2>Anika's Moments & Memories 📸</h2>
        <p>Hover or tap on the polaroid frames to flip them over and read warm messages!</p>
      </div>

      <div class="polaroid-grid">
        {/* Card 1 */}
        <div class="polaroid-card">
          <div class="polaroid-inner">
            <div class="polaroid-front">
              <div class="polaroid-img-box">
                <img src="/assets/anika_dressing.jpg" alt="Royal & Radiant Anika" />
              </div>
              <div class="polaroid-caption">Royal & Radiant 🌹</div>
            </div>
            <div class="polaroid-back">
              <h3>Dressed to Perfection</h3>
              <p>Dressed up, looking absolutely breathtaking, and creating priceless memories together. Every celebration with you feels magical!</p>
              <span class="signature">✨ Always cheering for you!</span>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div class="polaroid-card">
          <div class="polaroid-inner">
            <div class="polaroid-front">
              <div class="polaroid-img-box">
                <img src="/assets/anika_garden.jpg" alt="Sunshine & Smiles" />
              </div>
              <div class="polaroid-caption">Sunshine & Smiles 🌻</div>
            </div>
            <div class="polaroid-back">
              <h3>Blooms & Laughter</h3>
              <p>Surrounded by vibrant flowers, warm sunshine, and pure joy. Your smile brightens every day more than the summer sun!</p>
              <span class="signature">🥳 Stay wonderfully awesome!</span>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div class="polaroid-card">
          <div class="polaroid-inner">
            <div class="polaroid-front">
              <div class="polaroid-img-box">
                <img src="/assets/anika_drive.jpg" alt="Late Night Long Drive" />
              </div>
              <div class="polaroid-caption">Late Night Long Drive 🚗✨</div>
            </div>
            <div class="polaroid-back">
              <h3>Starlit Playlist Vibes</h3>
              <p>Peace signs, late-night car rides, great music, and endless road trips together. Every drive with you is an adventure!</p>
              <span class="signature">🌟 Favorite co-passenger forever!</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
