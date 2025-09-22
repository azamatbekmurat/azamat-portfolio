import React from "react";
import { SectionTitle } from "../components/SectionTitle";
import { EXPERIENCE } from "../data/experience";
import { ExperienceCard } from "../components/ExperienceCard";

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionTitle>Experience</SectionTitle>
        <div className="grid grid--2col">
          {EXPERIENCE.map((e) => (
            <ExperienceCard key={e.company} item={e} />
          ))}
        </div>
      </div>
    </section>
  );
}
