import './App.css'

const linkedInUrl = 'https://www.linkedin.com/in/may-cohen-919433329/'
const emailUrl = 'mailto:maycohen5588@gmail.com?subject=Opportunity%20for%20May%20Cohen'

const highlights = [
  { value: '25', label: 'Support representatives managed' },
  { value: '4', label: 'Shift supervisors led' },
  { value: '3', label: 'Security clearance level' },
]

const experience = [
  {
    role: 'Support Center Manager',
    place: 'Computing Center, Ministry of Defense - Calanit by One',
    years: '2023 - 2024',
    points: [
      'Managed a high-demand support center with daily operations, task allocation, and team performance.',
      'Owned service targets, KPIs, response times, SLA goals, escalations, and operational continuity.',
      'Prepared management reports and analytical SLA insights to improve service quality and efficiency.',
    ],
  },
  {
    role: 'Shift Supervisor',
    place: 'Computing Center, Ministry of Defense - Calanit by One',
    years: '2022 - 2023',
    points: [
      'Led representative teams while maintaining service standards and performance targets.',
      'Prioritized incidents and escalations during ongoing shift activity.',
      'Delivered group and individual training to strengthen professional knowledge and team performance.',
    ],
  },
  {
    role: 'Technical Support Representative',
    place: 'Computing Center, Ministry of Defense - Calanit by One',
    years: '2022',
    points: [
      'Provided Tier 1/2 support for Windows and complex organizational computing systems.',
      'Handled remote troubleshooting, Active Directory users and permissions, servers, VMware, Oracle, and network issues.',
      'Documented inquiries, tracked service calls, and maintained SLA compliance in an enterprise environment.',
    ],
  },
]

const skills = [
  'Microsoft Office 365',
  'SAP',
  'Active Directory',
  'Windows OS Support',
  'Remote Support',
  'VMware',
  'Networking',
  'Python',
  'GitHub',
  'SQL',
  'WordPress',
  'Canva',
  'Figma',
  'AI Tools',
]

function App() {
  return (
    <main className="page">
      <nav className="topbar" aria-label="Main navigation">
        <a href="#experience">Experience</a>
        <a href="#education">Education</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">Information Systems Management Student</p>
          <h1>May Cohen</h1>
          <p className="intro">
            Support center manager and technical support professional with hands-on enterprise experience in defense-sector computing environments, operations leadership, SLA management, and information systems.
          </p>
          <div className="actions" aria-label="Contact actions">
            <a className="button primary" href={emailUrl}>Contact</a>
            <a className="button secondary" href="/May-Cohen-CV.doc" download>Download CV</a>
            <a className="button secondary" href={linkedInUrl} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>

        <aside className="profile-panel" aria-label="Profile details">
          <a className="avatar" href={linkedInUrl} target="_blank" rel="noreferrer" aria-label="Open May Cohen LinkedIn profile">MC</a>
          <dl>
            <div>
              <dt>Residence</dt>
              <dd>Petah Tikva</dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd><a href="tel:+972509330759">050-9330759</a></dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd><a href={emailUrl}>maycohen5588@gmail.com</a></dd>
            </div>
            <div>
              <dt>LinkedIn</dt>
              <dd><a href={linkedInUrl} target="_blank" rel="noreferrer">May Cohen</a></dd>
            </div>
            <div>
              <dt>Languages</dt>
              <dd>Hebrew native, English professional</dd>
            </div>
          </dl>
        </aside>
      </section>

      <section className="stats" aria-label="Career highlights">
        {highlights.map((item) => (
          <div className="stat" key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </section>

      <section className="section" id="experience">
        <div className="section-heading">
          <p className="eyebrow">Professional Experience</p>
          <h2>Operations, support, and systems leadership</h2>
        </div>
        <div className="timeline">
          {experience.map((job) => (
            <article className="timeline-item" key={job.role}>
              <div className="timeline-meta">{job.years}</div>
              <div>
                <h3>{job.role}</h3>
                <p className="place">{job.place}</p>
                <ul>
                  {job.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="split-section" id="education">
        <article>
          <p className="eyebrow">Education</p>
          <h2>BA in Information Systems Management</h2>
          <p className="muted">Ono Academic College, 2024 - Present</p>
          <p>
            Courses include JavaScript, web development, data mining, DSS fundamentals, UI design, AI in business, algorithms, and development in JavaScript.
          </p>
        </article>
        <article>
          <h2>Network Manager, Cyber Defense and Telecommunications</h2>
          <p className="eyebrow">Military Service</p>
          <p className="muted">2019 - 2022</p>
          <div className="volunteering-block">
            <p className="eyebrow">Volunteering</p>
            <p>
              Volunteer mentor in the Perach Project, supporting social and educational development for elementary-school students.
            </p>
          </div>
        </article>
      </section>

      <section className="section" id="skills">
        <div className="section-heading">
          <p className="eyebrow">Computer Skills</p>
          <h2>Technical tools and platforms</h2>
        </div>
        <div className="skill-grid">
          {skills.map((skill) => <span key={skill}>{skill}</span>)}
        </div>
      </section>

      <section className="contact" id="contact">
        <div>
          <p className="eyebrow">Open to opportunities</p>
          <h2>Let us connect</h2>
          <p>For information systems, technical support, operations, and junior development roles.</p>
        </div>
        <div className="contact-actions">
          <a className="button primary" href={emailUrl}>Send Email</a>
          <a className="button secondary dark" href={linkedInUrl} target="_blank" rel="noreferrer">LinkedIn Profile</a>
        </div>
      </section>
    </main>
  )
}

export default App
