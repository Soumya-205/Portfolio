import Hero from "../components/Hero";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import "./Home.css";

const CONTACT_LINKS = [
  {
    label: "soumyashradha449@gmail.com",
    icon: Mail,
    clickable: false,
  },
  {
    label: "GitHub",
    href: "https://github.com/Soumya-205",
    icon: FaGithub,
    clickable: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/soumya-shradha-164443327",
    icon: FaLinkedin,
    clickable: true,
  },
];

export default function Home() {
  return (
    <div className="home">
      <Hero
        name="Soumya Shradha"
        tagline="Building things end to end, one late-night debugging session at a time."
      />

      <footer className="home-contact">
        <p className="contact-label">Contact me</p>
        <div className="contact-links">
          {CONTACT_LINKS.map(({ label, href, icon: Icon, clickable }) =>
            clickable ? (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="contact-pill"
              >
                <Icon size={18} aria-hidden="true" />
                <span>{label}</span>
              </a>
            ) : (
              <span key={label} className="contact-pill contact-pill-static">
                <Icon size={18} aria-hidden="true" />
                <span>{label}</span>
              </span>
            )
          )}
        </div>
      </footer>
    </div>
  );
}