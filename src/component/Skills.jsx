const coreSkills = [
  { name: 'Core Java (OOP, Collections, Streams)', level: 80 },
  { name: 'Spring MVC', level: 70 },
  { name: 'React.js', level: 65 },
  { name: 'HTML / CSS / JavaScript', level: 75 },
  { name: 'Bootstrap', level: 72 },
];

const otherSkills = [
  { name: 'MySQL / SQL', level: 70 },
  { name: 'Eclipse IDE', level: 75 },
  { name: 'Visual Studio Code', level: 80 },
  { name: 'Data Structures & Algorithms', level: 65 },
  { name: 'Problem Solving', level: 68 },
];

const tools = [
  'Java', 'Spring MVC', 'React.js', 'Bootstrap',
  'MySQL', 'HTML', 'CSS', 'JavaScript',
  'Visual Studio Code', 'Eclipse IDE', 'MySQL Workbench',
  'Cursor AI',
];

const SkillBar = ({ name, level }) => (
  <div className="skill-item">
    <div className="skill-header">
      <span>{name}</span>
      <span>{level}%</span>
    </div>
    <div className="skill-bar">
      <div className="skill-fill" style={{ width: `${level}%` }}></div>
    </div>
  </div>
);

const Skills = () => {
  return (
    <section className="skills" id="skills">
      <div className="container">
        <h2 className="section-title">Technical <span>Skills</span></h2>
        <div className="section-divider"></div>
        <p className="section-subtitle">Technologies I've learned and worked with</p>

        <div className="skills-grid">
          <div className="skills-category">
            <h3>☕ Java & Backend</h3>
            {coreSkills.map(s => <SkillBar key={s.name} {...s} />)}
          </div>
          <div className="skills-category">
            <h3>🔧 Other Skills</h3>
            {otherSkills.map(s => <SkillBar key={s.name} {...s} />)}
          </div>
          <div className="skills-category">
            <h3>🛠️ Tools & Technologies</h3>
            <div className="tech-tags">
              {tools.map(t => (
                <span key={t} className="tech-tag">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
