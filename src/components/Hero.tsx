import PortraitCanvas from "./PortraitCanvas";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-layout">
        {/* Portrait */}
        <div className="hero-image">
          <PortraitCanvas />
        </div>

        {/* Hero Content */}
        <div className="hero-content">
          <p className="hero-status">&gt; SYSTEM READY</p>

          <h1 className="hero-name">
            CHRISTIAN LEONARD FRANCO FERNANDEZ
            <span className="cursor">_</span>
          </h1>

          <h2 className="hero-title">SOFTWARE DEVELOPER</h2>

          <p className="hero-description">
            I build full-stack web apps and machine learning tools with React,
            TypeScript, Python & PostgreSQL. Open to software engineering and
            data roles in the NJ / NYC area or remote.
          </p>

          {/* Hero Buttons */}
          <div className="hero-buttons">
            <a href="#projects" className="retro-button">
              VIEW PROJECTS
            </a>

            <a
              href="/Christian_Franco_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="retro-button"
            >
              RESUME
            </a>

            <a href="#contact" className="retro-button">
              CONTACT ME
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
