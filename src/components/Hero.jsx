import Logo from "../assets/logo.svg";
import "./Hero.css";

export default function Hero({
  name,
  eyebrow,
  tagline,
  showIntro = true,
}) {
  return (
    <section className="hero" aria-label="Site header">
      <div className="hero-logo">
        <img src={Logo} alt="Soumya Shradha logo" className="hero-logo-mark" />
      </div>

      <nav className="hero-nav" aria-label="Primary">
        <a href="/about" className="nav-pill">ABOUT</a>
        <a href="/projects" className="nav-pill">PROJECTS</a>
        <a href="/skills" className="nav-pill">SKILLS</a>
        <a href="/resume" className="nav-pill">RESUME</a>
        <a href="/contact" className="nav-pill">CONTACT</a>
        <a href="/admin" className="nav-pill nav-pill-admin">ADMIN</a>
      </nav>

      {showIntro && (
        <div className="hero-intro">
          {eyebrow && <p className="hero-eyebrow">{eyebrow}</p>}
          <h1 className="hero-name">{name}</h1>
          {tagline && <p className="hero-tagline">{tagline}</p>}
        </div>
      )}
    </section>
  );
}