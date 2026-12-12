import React from 'react';
import { TeamSection } from './components/TeamSection';

export const App: React.FC = () => {
  return (
    <div className="tenure-page">
      <header className="tenure-hero">
        <div className="tenure-hero-inner">
          <div className="tenure-club-pill">
            <span>★ CODING CLUB • TENURE 2026-27 ★</span>
          </div>
          <h1>TENURE LEADERSHIP &amp; SQUADS</h1>
          <p>
            Meet the builders, designers, organizers, and community leaders
            driving our coding club this tenure.
          </p>
        </div>
      </header>

      <main>
        <TeamSection />
      </main>

      <footer className="tenure-footer">
        <p>CODING CLUB • SUPER MARIO WORLD TENURE DIRECTORY</p>
      </footer>
    </div>
  );
};

export default App;
