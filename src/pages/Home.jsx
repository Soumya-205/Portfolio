import Hero from "../components/Hero";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import "./Home.css";

const CONTACT_LINKS = [
  {
    label: "soumyashradha449@gmail.com",
    href: "mailto:soumyashradha449@gmail.com",
    icon: Mail,
  },
  { label: "GitHub", href: "https://github.com/Soumya-205", icon: FaGithub },
  { label: "LinkedIn", href: "#", icon: FaLinkedin },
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
          {CONTACT_LINKS.map(({ label, href, icon: Icon }) => (
            <a key={label} href={href} className="contact-pill">
              <Icon size={18} aria-hidden="true" />
              <span>{label}</span>
            </a>
          ))}
        </div>
      </footer>
    </div>
  );
}