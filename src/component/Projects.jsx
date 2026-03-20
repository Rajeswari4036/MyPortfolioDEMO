const projects = [
  {
    icon: '🚌',
    title: 'Bus Reservation System',
    type: 'Academic Project',
    description:
      'Developed a Core Java-based application to handle bus booking, seat allocation, and passenger record management. Implemented backend logic for ticket booking validation, seat availability checks, and fare calculation. Applied modular programming and OOP principles for maintainability and scalability. Integrated SQL database to store and manage bus details, passenger records, booking history, and transaction data with CRUD operations.',
    tech: ['HTML', 'CSS', 'Bootstrap', 'Core Java', 'MySQL'],
    github: '#',
    demo: '#',
  },
];

const Projects = () => {
  return (
    <section className="projects" id="projects">
      <div className="container">
        <h2 className="section-title">My <span>Projects</span></h2>
        <div className="section-divider"></div>
        <p className="section-subtitle">Projects I've built during college and self-learning</p>

        <div className="projects-grid">
          {projects.map((p) => (
            <div key={p.title} className="project-card">
              <div className="project-header">
                <span className="project-icon">{p.icon}</span>
                <div>
                  <h3>{p.title}</h3>
                  <div className="project-type">{p.type}</div>
                </div>
              </div>
              <div className="project-body">
                <p>{p.description}</p>
                <div className="project-tech">
                  {p.tech.map(t => <span key={t}>{t}</span>)}
                </div>
                <div className="project-links">
                  <a href={p.github} className="project-link github">⭐ GitHub</a>
                  <a href={p.demo} className="project-link demo">🔗 Live Demo</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
