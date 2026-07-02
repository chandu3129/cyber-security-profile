import './App.css'

function App() {
  const skills = [
    'Cyber Security',
    'Ethical Hacking',
    'Network Security',
    'Digital Forensics',
    'SQL',
    'HTML',
    'C / C++',
    'Linux Fundamentals',
  ]

  const education = [
    {
      school: 'AVN Institute of Engineering and Technology',
      degree: 'B.Tech in Cyber Security',
      period: '2024 - 2027',
      details: '3rd-year student building a strong foundation in security concepts, systems, and practical learning.',
    },
    {
      school: 'Anurag College of Engineering',
      degree: 'Diploma in Electrical and Electronics Engineering',
      period: '2020 - 2023',
      details: 'Completed with a solid technical base and developed analytical and problem-solving skills.',
    },
  ]

  const experience = [
    {
      title: 'AI Intern',
      org: 'FlyRank',
      period: 'June 2026',
      details: 'Selected for the FlyRank AI Internship Program to work on organic growth and AI-driven solutions.',
    },
    {
      title: 'Cyber Security Intern',
      org: 'CodeAlpha',
      period: '2025',
      details: 'Gained exposure to real-world cyber security concepts, practical problem-solving, and hands-on learning.',
    },
    {
      title: 'Social Entrepreneurship Intern',
      org: 'Hamari Pahchan NGO',
      period: '2025',
      details: 'Worked through the Swaraj Fellowship and social impact internship focused on leadership and community contribution.',
    },
  ]

  const certifications = [
    '5-Day AI Agents Intensive Course with Google',
    'Linux Fundamentals Part 1 - TryHackMe',
    'Search Skills - TryHackMe',
    'Defensive Security Intro - TryHackMe',
    'SOC Role in Blue Team - TryHackMe',
    'Junior Security Analyst Intro - TryHackMe',
  ]

  const achievements = [
    'Strong interest in ethical hacking, network security, and digital forensics.',
    'Actively learning tools such as Nmap, Wireshark, and Kali Linux.',
    'Completed multiple cyber security learning rooms on TryHackMe to strengthen practical knowledge.',
    'Motivated to contribute to security teams with curiosity, discipline, and continuous learning.',
  ]

  return (
    <div className="profile-shell">
      <header className="hero-card">
        <div className="hero-text">
          <p className="eyebrow">Cyber Security • B.Tech Student • Open to Internships</p>
          <h1>Chandu Tarigoppula</h1>
          <p className="subheading">
            Passionate about ethical hacking, network security, digital forensics, and safe technology practices.
          </p>
          <div className="pill-row">
            <span className="pill">Hyderabad, Telangana</span>
            <span className="pill">On-site • Hybrid</span>
            <span className="pill">Open to work</span>
          </div>
          <div className="action-row">
            <a className="primary-link" href="https://www.linkedin.com/in/chandu-tarigoppula-81b282263" target="_blank" rel="noreferrer">
              View LinkedIn Profile
            </a>
            <a className="secondary-link" href="mailto:tarigopula321@gmail.com">
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero-side">
          <div className="avatar">CT</div>
          <p className="side-title">Career Focus</p>
          <p className="side-copy">Building a career in cyber security with practical learning, strong fundamentals, and real-world curiosity.</p>
        </div>
      </header>

      <main className="content-grid">
        <section className="card">
          <h2>Professional Summary</h2>
          <p>
            I am a B.Tech 3rd-year student in Cyber Security at AVN Institute of Engineering and Technology. I enjoy solving security challenges, learning practical tools, and strengthening my understanding of cyber defense and AI security.
          </p>
        </section>

        <section className="card">
          <h2>Core Skills</h2>
          <div className="skill-list">
            {skills.map((skill) => (
              <span className="skill-chip" key={skill}>{skill}</span>
            ))}
          </div>
        </section>

        <section className="card">
          <h2>Education</h2>
          <div className="timeline-list">
            {education.map((item) => (
              <div className="timeline-item" key={item.school}>
                <h3>{item.school}</h3>
                <p className="timeline-meta">{item.degree} • {item.period}</p>
                <p>{item.details}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="card">
          <h2>Internships & Experience</h2>
          <div className="timeline-list">
            {experience.map((item) => (
              <div className="timeline-item" key={`${item.org}-${item.title}`}>
                <h3>{item.title}</h3>
                <p className="timeline-meta">{item.org} • {item.period}</p>
                <p>{item.details}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="card">
          <h2>Certifications & Learning</h2>
          <ul className="check-list">
            {certifications.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="card">
          <h2>Key Achievements</h2>
          <ul className="check-list">
            {achievements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  )
}

export default App
