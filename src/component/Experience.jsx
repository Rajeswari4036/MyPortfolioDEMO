const experiences = [
  {
    title: 'Java Backend Intern',
    company: '🏢 TechNova Solutions Pvt. Ltd., Bangalore',
    period: 'Jun 2024 – Aug 2024',
    points: [
      'Developed REST API endpoints for a student result management portal using Spring Boot',
      'Integrated MySQL database with Hibernate ORM for CRUD operations',
      'Generated PDF reports using iText library for student mark sheets',
      'Participated in daily stand-ups and sprint planning in an Agile team',
      'Wrote unit tests using JUnit 5 and fixed bugs reported by QA team',
    ],
  },
  {
    title: 'Open Source Contributor',
    company: '🌐 GitHub – Personal & Community Projects',
    period: '2023 – Present',
    points: [
      'Contributed bug fixes and feature enhancements to 2 open-source Java projects on GitHub',
      'Raised and resolved issues related to Spring Boot REST API improvements',
      'Maintained personal repositories with well-documented Java projects',
      'Actively participated in code reviews and pull request discussions',
    ],
  },
  {
    title: 'Java Programming Trainee',
    company: '🎓 NPTEL / Coursera Online Training',
    period: 'Jan 2023 – May 2023',
    points: [
      'Completed "Java Programming and Software Engineering Fundamentals" on Coursera',
      'Learned OOP principles, data structures, and algorithm design in Java',
      'Built 5+ mini-projects as part of course assignments',
      'Scored 92% in the final assessment and received a verified certificate',
    ],
  },
];

const Experience = () => {
  return (
    <section className="experience" id="experience">
      <div className="container">
        <h2 className="section-title">Internship & <span>Experience</span></h2>
        <div className="section-divider"></div>
        <p className="section-subtitle">My hands-on learning journey</p>

        <div className="timeline">
          {experiences.map((exp) => (
            <div key={exp.title + exp.company} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-card">
                <div className="timeline-top">
                  <h3>{exp.title}</h3>
                  <span className="timeline-period">{exp.period}</span>
                </div>
                <div className="timeline-company">{exp.company}</div>
                <ul>
                  {exp.points.map(p => <li key={p}>{p}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
