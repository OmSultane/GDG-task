import React from 'react';
import { TeamSection } from './components/TeamSection';

export const App: React.FC = () => {
  return (
    <div className="tenure-page">
      <header className="tenure-hero">
        <div className="tenure-hero-inner">
          <div className="tenure-club-pill">
            <span>★ GOOGLE DEVELOPER GROUPS (GDG) • TENURE 2026-27 ★</span>
          </div>
          <h1>GDG TEAM &amp; TENURE LEADERSHIP</h1>
          <p>
            Meet the GDG Members, Organizers, and Domain Heads driving our
            Google Developer Groups (GDG) journey this tenure.
          </p>
        </div>
      </header>

      <main>
        <TeamSection />
      </main>

      <footer className="tenure-footer">
        <p>GOOGLE DEVELOPER GROUPS (GDG) • SUPER MARIO WORLD TENURE DIRECTORY</p>
      </footer>
    </div>
  );
};

export default App;
