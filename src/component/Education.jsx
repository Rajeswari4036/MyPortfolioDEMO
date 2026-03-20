const educations = [
  {
    icon: '🎓',
    degree: 'Bachelor of Computer Applications (BCA)',
    school: 'Sri Ram Nallamani Yadava College Of Arts and Science, Tenkasi',
    year: '2025',
    grade: 'CGPA: 8.30 / 10',
  },
  {
    icon: '🏫',
    degree: 'HSC (Higher Secondary Certificate)',
    school: 'Punitha Arullapper Hr.sec School, Avudaiyanoor, Tenkasi',
    year: '2022',
    grade: 'Percentage: 70%',
  },
  {
    icon: '📖',
    degree: 'SSLC (Secondary School Leaving Certificate)',
    school: 'Punitha Arullapper Hr.sec School, Avudaiyanoor, Tenkasi',
    year: '2020',
    grade: 'Percentage: 80%',
  },
];

const certifications = [
  { icon: '☕', title: 'Java FullStack Development Course', org: 'Chennai - 2025' },
];

const Education = () => {
  return (
    <section className="education" id="education">
      <div className="container">
        <h2 className="section-title">Education & <span>Certifications</span></h2>
        <div className="section-divider"></div>
        <p className="section-subtitle">Academic background and online certifications</p>

        <div className="education-grid">
          {educations.map((edu) => (
            <div key={edu.degree} className="edu-card">
              <div className="edu-icon">{edu.icon}</div>
              <div>
                <div className="edu-degree">{edu.degree}</div>
                <div className="edu-school">{edu.school}</div>
                <div className="edu-year">📅 {edu.year}</div>
                <span className="edu-grade">{edu.grade}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="certs-grid">
          {certifications.map((cert) => (
            <div key={cert.title} className="cert-card">
              <div className="cert-icon">{cert.icon}</div>
              <h4>{cert.title}</h4>
              <p>{cert.org}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
