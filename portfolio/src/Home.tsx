import meImage from "./assets/me.jpg";

import {
  FaLinkedin,
  FaGithub,
  FaFacebook,
  FaKaggle,
} from "react-icons/fa";
import { SiGooglescholar, SiCodeforces } from "react-icons/si";

export default function Home() {
  return (
    <section id="home" className="hero">
      {/* LEFT SIDE CONTENT */}
      <div className="hero-content">
        <h1 className="hero-title">
          <span>Mehreen Rahman</span>
        </h1>

        <p className="hero-eyebrow">Exploring Opportunities in</p>

        <h2 className="hero-subtitle">
          Machine Learning · Data Science <br />
          <span>Generative AI · AI Engineering</span>
        </h2>

        <div className="hero-actions">
          <a href="/Mehreen_Rahman_CV.pdf" download className="btn">
            Download CV
          </a>
        </div>

        {/* SOCIAL ICONS (replaces hero-links text) */}
        <div className="hero-socials">
          <a href="https://linkedin.com" target="_blank" rel="noreferrer">
            <FaLinkedin />
          </a>
          <a href="https://github.com" target="_blank" rel="noreferrer">
            <FaGithub />
          </a>
          <a href="https://scholar.google.com" target="_blank" rel="noreferrer">
            <SiGooglescholar />
          </a>
          <a href="https://kaggle.com" target="_blank" rel="noreferrer">
            <FaKaggle />
          </a>
          <a href="https://codeforces.com" target="_blank" rel="noreferrer">
            <SiCodeforces />
          </a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer">
            <FaFacebook />
          </a>
        </div>
      </div>

      {/* RIGHT SIDE IMAGE */}
      <div className="portrait-frame">
        <img src={meImage} alt="Mehreen Rahman" />
      </div>
    </section>
  );
}
