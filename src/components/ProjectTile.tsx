import React from "react";
import type { ProjectItem } from "../types";

export function ProjectTile({ item }: { item: ProjectItem }) {
  return (
    <a
      className="project"
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
    >
      <div className="project__image-wrap">
        <img
          src={item.image}
          alt={item.title}
          className="project__image"
          loading="lazy"
        />
      </div>
      <div className="project__body">
        <div>
          <h3 className="project__title">{item.title}</h3>
          <p className="muted">{item.description}</p>
        </div>
        <div className="badges badges--thin">
          {item.tags?.map((t, i) => (
            <span key={i} className="badge badge--outline">
              {t}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
}
