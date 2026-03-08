const drivers = [
  { name: "Michele Grupe", role: "Team Owner / Driver" },
  { name: "Abdullah Badawi", role: "Driver" },
  { name: "Christian Cassens", role: "Driver" },
  { name: "Christian Reinhardt", role: "Driver" },
  { name: "Dima Cukreev", role: "Driver" },
  { name: "Johannes Schropp", role: "Driver" },
  { name: "Ludwig Gemmer", role: "Driver" },
  { name: "Pascal Nagl", role: "Driver" },
  { name: "Patrick Sitter", role: "Driver" },
  { name: "Robert Fiebig", role: "Driver" },
  { name: "Simon Jöken", role: "Driver" },
  { name: "Wolfgang Stöffgen", role: "Driver" },
];

const pillars = [
  {
    title: "Discipline",
    text: "Clean racing, calm decisions and a standard that holds under pressure.",
  },
  {
    title: "Team Identity",
    text: "A serious sim racing environment built on trust, loyalty and shared ambition.",
  },
  {
    title: "Performance",
    text: "We focus on preparation, consistency and results that are earned the right way.",
  },
];

const highlights = [
  "Competitive iRacing environment",
  "Endurance mindset and team structure",
  "Clear visual identity and premium presentation",
  "Community driven and performance focused",
];

const stats = [
  { value: "12", label: "Team Members" },
  { value: "1", label: "Shared Standard" },
  { value: "100%", label: "Commitment" },
];

const sponsors = [
  {
    name: "Your Brand Here",
    text: "A premium placement for future partners who want visibility in a serious sim racing environment.",
  },
  {
    name: "Partnership Opportunity",
    text: "Ideal for brands that value professionalism, clean visuals and authentic team representation.",
  },
  {
    name: "Community Partner",
    text: "Perfect for collaborations that support growth, engagement and a strong team identity.",
  },
];

export default function HomePage() {
  return (
    <main className="page-shell">
      <header className="site-header">
        <div className="container nav-row">
          <a href="#home" className="brand">
            <img src="/logo.png" alt="UNIQUE-SIM Motorsports logo" className="brand-logo" />
            <span>
              <strong>UNIQUE-SIM</strong>
              <small>Motorsports</small>
            </span>
          </a>

          <nav className="main-nav">
            <a href="#about">About</a>
            <a href="#team">Team</a>
            <a href="#sponsors">Sponsors</a>
            <a href="#community">Community</a>
            <a href="#contact">Contact</a>
          </nav>

          <a
            href="https://discord.com/invite/wmG9Xfd628"
            target="_blank"
            rel="noreferrer"
            className="button button-outline header-cta"
          >
            Join Discord
          </a>
        </div>
      </header>

      <section id="home" className="hero section">
        <div className="hero-grid container">
          <div className="hero-copy fade-up">
            <div className="eyebrow">Premium iRacing Team Onepager</div>
            <h1>UNIQUE-SIM Motorsports</h1>
            <p className="lead">
              Built for serious sim racing. Defined by discipline, identity and performance.
              We race with intent, prepare with focus and represent our team with pride on every lap.
            </p>

            <div className="hero-actions">
              <a href="#team" className="button button-solid">
                Explore the Team
              </a>
              <a
                href="https://www.instagram.com/uniquesim_motorsports/"
                target="_blank"
                rel="noreferrer"
                className="button button-outline"
              >
                Instagram
              </a>
            </div>

            <div className="stats-grid">
              {stats.map((stat) => (
                <div key={stat.label} className="stat-card">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-card fade-in">
            <div className="logo-frame">
              <img src="/logo.png" alt="UNIQUE-SIM Motorsports logo" className="hero-logo" />
            </div>

            <div className="highlights-grid">
              {highlights.map((item) => (
                <div key={item} className="highlight-item">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section section-muted section-bordered">
        <div className="container">
          <div className="section-heading">
            <div className="eyebrow">About the Team</div>
            <h2>More than a team name. A clear standard.</h2>
            <p>
              UNIQUE-SIM Motorsports stands for a focused and structured approach to iRacing.
              We value racecraft, communication and a professional presence just as much as speed.
              The goal is simple: build a team identity that feels strong, modern and unmistakably our own.
            </p>
          </div>

          <div className="three-grid">
            {pillars.map((pillar) => (
              <article key={pillar.title} className="feature-card fade-up">
                <div className="feature-icon" aria-hidden="true">
                  ●
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="team" className="section">
        <div className="container">
          <div className="section-heading heading-row">
            <div>
              <div className="eyebrow">Roster</div>
              <h2>Drivers and leadership</h2>
              <p>
                A committed lineup with a shared mindset. Every member contributes to the culture,
                structure and presence of UNIQUE-SIM Motorsports.
              </p>
            </div>
            <div className="tag-box">Team Lead: Michele Grupe</div>
          </div>

          <div className="roster-grid">
            {drivers.map((driver) => (
              <article key={driver.name} className="driver-card fade-up">
                <div className="driver-mark">{driver.name.charAt(0)}</div>
                <h3>{driver.name}</h3>
                <p>{driver.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="sponsors" className="section section-dark section-bordered">
        <div className="container split-grid">
          <div className="panel panel-soft">
            <div className="eyebrow">Partnerships</div>
            <h2>Built for strong partners and long term collaborations</h2>
            <p>
              UNIQUE-SIM Motorsports offers a premium digital presence and a serious team identity.
              We are open to partnerships with brands, communities and businesses that fit our mindset
              and want to grow together with a focused sim racing team.
            </p>
          </div>

          <div className="sponsor-grid">
            {sponsors.map((sponsor) => (
              <article key={sponsor.name} className="sponsor-card fade-up">
                <h3>{sponsor.name}</h3>
                <p>{sponsor.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="community" className="section section-bordered">
        <div className="container split-grid">
          <div className="panel panel-soft">
            <div className="eyebrow">Community</div>
            <h2>Follow the team and stay connected</h2>
            <p>
              UNIQUE-SIM Motorsports is more than a lineup. It is a community around shared passion,
              strong identity and serious racing. Join the conversation and follow the journey.
            </p>
          </div>

          <div className="community-grid">
            <a
              href="https://discord.com/invite/wmG9Xfd628"
              target="_blank"
              rel="noreferrer"
              className="community-card fade-up"
            >
              <div className="community-icon">◎</div>
              <h3>Discord</h3>
              <p>Join our server, connect with the team and become part of the UNIQUE-SIM community.</p>
              <span>Enter server</span>
            </a>

            <a
              href="https://www.instagram.com/uniquesim_motorsports/"
              target="_blank"
              rel="noreferrer"
              className="community-card fade-up"
            >
              <div className="community-icon">◌</div>
              <h3>Instagram</h3>
              <p>Follow team updates, visuals, race moments and the evolving identity of the team.</p>
              <span>View profile</span>
            </a>
          </div>
        </div>
      </section>

      <section className="section section-muted section-bordered">
        <div className="container split-grid final-grid">
          <div>
            <div className="eyebrow">Why UNIQUE-SIM</div>
            <h2>A clean final section with a clear message</h2>
            <p>
              This team stands for discipline, presence and shared ambition. The final version of this onepager
              keeps the focus exactly where it should be: identity, people, community and partnership.
            </p>
          </div>

          <div className="mini-grid">
            <div className="mini-card">
              <span>Style</span>
              <strong>Premium and minimal</strong>
            </div>
            <div className="mini-card">
              <span>Focus</span>
              <strong>Team, community, sponsors</strong>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="container">
          <div className="contact-panel">
            <div>
              <div className="eyebrow">Contact</div>
              <h2>Ready to connect with UNIQUE-SIM Motorsports?</h2>
              <p>
                We are open to strong connections, ambitious drivers and people who believe in a clean,
                disciplined and premium team culture. Reach out through our channels and start the conversation.
              </p>
            </div>

            <div className="contact-grid">
              <div className="mini-card">
                <span>Team Name</span>
                <strong>UNIQUE-SIM Motorsports</strong>
              </div>
              <div className="mini-card">
                <span>Primary Contact</span>
                <strong>Michele Grupe</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-row">
          <div>© 2026 UNIQUE-SIM Motorsports. All rights reserved.</div>
          <div className="footer-links">
            <a href="#home">Top</a>
            <a href="https://discord.com/invite/wmG9Xfd628" target="_blank" rel="noreferrer">
              Discord
            </a>
            <a href="https://www.instagram.com/uniquesim_motorsports/" target="_blank" rel="noreferrer">
              Instagram
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
