import React from "react";
import { SectionTitle } from "../components/SectionTitle";
import { EMAIL, GITHUB, LINKEDIN } from "../data/site";
import { Github, Linkedin, Mail } from "lucide-react";

export function Contact() {
  const subject = encodeURIComponent("Portfolio inquiry from your site");
  const bodyLines = [
    "Hi Azamat,",
    "",
    "I saw your portfolio and would love to connect about ...",
    "",
    "Thanks,",
    "",
  ];
  const body = encodeURIComponent(bodyLines.join("\r\n"));
  const mailto = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionTitle>Get in Contact</SectionTitle>
        <div className="card card--narrow">
          <div className="card__content">
            <p className="muted">
              Like what you see? Click below to draft an email. It opens your
              mail client with a pre‑filled subject & body.
            </p>
            <div className="actions mt">
              <a href={mailto} className="btn">
                <Mail size={16} /> Email Me
              </a>
              <a href={`mailto:${EMAIL}`} className="link muted">
                Or copy my email: {EMAIL}
              </a>
              <span className="sep">•</span>
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={GITHUB}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
