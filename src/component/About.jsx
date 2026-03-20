const About = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <h2 className="section-title">About <span>Me</span></h2>
        <div className="section-divider"></div>
        <p className="section-subtitle">Get to know me better</p>

        <div className="about-grid">
          <div className="about-text">
            <p>
              I'm <strong style={{ color: '#f89820' }}>Rajeswari R</strong>, a fresh BCA graduate 
              from Sri Ram Nallamani Yadava College of Arts and Science (2025) with a strong foundation 
              in Java programming, object-oriented design, and full-stack development.
            </p>
            <p>
              Seeking a Full Stack Developer role to apply my skills in Java, MySQL, and React.js, 
              contribute to innovative projects, and enhance my technical growth.
            </p>
            <p>
              I have completed a Java FullStack Development Course and built a Bus Reservation System 
              project using HTML, CSS, Bootstrap, Core Java, and MySQL. I'm a quick learner, a team player, 
              and I'm actively looking for my first full-time Full Stack Developer role where I can grow 
              and contribute meaningfully.
            </p>
            <div className="about-info">
              <div className="about-info-item">
                <strong>Name</strong>
                <span>Rajeswari R</span>
              </div>
              <div className="about-info-item">
                <strong>Location</strong>
                <span>Tenkasi, Tamil Nadu, India</span>
              </div>
              <div className="about-info-item">
                <strong>Degree</strong>
                <span>BCA (2025)</span>
              </div>
              <div className="about-info-item">
                <strong>Status</strong>
                <span>Actively Looking 🔍</span>
              </div>
            </div>
          </div>

          <div className="about-cards">
            <div className="about-card">
              <div className="about-card-icon">☕</div>
              <h3>Java</h3>
              <p>Strong grasp of Core Java, OOP, Collections, Exception Handling & Streams</p>
            </div>
            <div className="about-card">
              <div className="about-card-icon">🌐</div>
              <h3>React.js</h3>
              <p>Building interactive front-end applications with React.js and components</p>
            </div>
            <div className="about-card">
              <div className="about-card-icon">🗄️</div>
              <h3>MySQL</h3>
              <p>Hands-on with MySQL database design, queries, and CRUD operations</p>
            </div>
            <div className="about-card">
              <div className="about-card-icon">🛠️</div>
              <h3>Tools</h3>
              <p>VS Code, Eclipse IDE, MySQL Workbench, Bootstrap, Spring MVC</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
