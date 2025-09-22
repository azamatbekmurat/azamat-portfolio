import React from "react";
import { SectionTitle } from "../components/SectionTitle";
import { SUMMARY } from "../data/summary";
import { GITHUB, LINKEDIN, PERSONAL_SITE } from "../data/site";
import { Github, Linkedin } from "lucide-react";

export function About() {
  const paragraphs = String(SUMMARY ?? "")
    .replace(/\r\n/g, "\n")
    .split(/\n+/)
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <section id="about" className="section">
      <div className="container">
        <SectionTitle>About</SectionTitle>
        <div className="grid grid--2col-narrow">
          <div className="muted text">
            {paragraphs.map((p, i) => (
              <p key={i} className={i ? "mt" : undefined}>
                {p}
              </p>
            ))}
            <div className="badges mt">
              {[
                "React",
                "TypeScript",
                "React Native",
                ".NET/C#",
                "Azure DevOps",
                "SQL",
                "CI/CD",
              ].map((t) => (
                <span key={t} className="badge">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="card">
            <div className="card__header">
              <strong>Links</strong>
            </div>
            <div className="card__content links">
              <a
                href={GITHUB}
                target="_blank"
                rel="noreferrer"
                className="link"
              >
                <Github size={16} /> GitHub
              </a>
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noreferrer"
                className="link"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
              <a
                href={PERSONAL_SITE}
                target="_blank"
                rel="noreferrer"
                className="link"
              >
                Personal Site
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
