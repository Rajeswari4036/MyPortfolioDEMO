const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="hero-text">
          <p className="hero-greeting">👋 Hello, I'm</p>
          <h1 className="hero-name">Rajeswari R</h1>
          <h2 className="hero-title">Full Stack Developer (Fresher)</h2>
          <p className="hero-desc">
            A passionate BCA graduate eager to kickstart my career as a Full Stack Developer.
            I have strong skills in Java, MySQL, React.js, and I'm ready to contribute to 
            innovative projects and enhance my technical growth.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn-primary">View My Projects</a>
            <a href="#contact" className="btn-outline">Hire Me</a>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <div className="hero-stat-num">2025</div>
              <div className="hero-stat-label">Graduate</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-num">1</div>
              <div className="hero-stat-label">Project</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-num">1</div>
              <div className="hero-stat-label">Certification</div>
            </div>
          </div>
        </div>
        <div className="hero-avatar">
          <div className="hero-avatar-circle">💻</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
