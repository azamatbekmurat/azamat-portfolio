import React from "react";
import { SectionTitle } from "../components/SectionTitle";
import { PROJECTS } from "../data/projects";
import { ProjectTile } from "../components/ProjectTile";

export function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionTitle>Projects</SectionTitle>
        <div className="grid grid--3col">
          {PROJECTS.map((p) => (
            <ProjectTile key={p.title} item={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
