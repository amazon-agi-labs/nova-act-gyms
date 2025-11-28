import { Link } from 'react-router-dom';
import '../styles/gym-home.css';

export default function GymHomePage() {
  return (
    <>
      <main className="gym-home-page">
        <section className="gym-hero">
          <div className="container">
            <h1 className="gym-title">Welcome to the Nova Act Gym</h1>
            <p className="gym-subtitle">
              Explore immersive experiences and interactive demonstrations
            </p>
          </div>
        </section>

        <section className="gym-experiences">
          <div className="container">
            <h2 className="section-title">Featured Experiences</h2>
            
            <div className="experience-grid">
              {/* NextDot Travels Experience */}
              <Link to="/next-dot" className="experience-card">
                <div className="experience-logo">NextDot</div>
                <h3 className="experience-subtitle">Travels</h3>
                <p className="experience-description">
                  Beyond the Pale Blue Dot - Book your journey to exotic destinations 
                  across the solar system and beyond.
                </p>
                <span className="experience-cta">Explore →</span>
              </Link>

              {/* Placeholder for future experiences */}
              <div className="experience-card coming-soon">
                <div className="experience-icon">✨</div>
                <h3 className="experience-title">More Coming Soon</h3>
                <p className="experience-description">
                  Stay tuned for more interactive experiences and demonstrations.
                </p>
                <span className="experience-cta disabled">Coming Soon</span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
