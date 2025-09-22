import React from "react";
import type { ExperienceItem } from "../types";

export function ExperienceCard({ item }: { item: ExperienceItem }) {
  return (
    <div className="card">
      <div className="card__header">
        <div className="experience__title">
          {item.logo && (
            <img
              src={item.logo}
              alt={`${item.company} logo`}
              className="experience__logo"
            />
          )}
          <span className="experience__company">{item.company}</span>
          {item.role && (
            <span className="experience__role"> • {item.role}</span>
          )}
        </div>
        <div className="experience__meta">
          {item.location && <span>{item.location}</span>}
          {item.period && <span className="dot">•</span>}
          {item.period && <span>{item.period}</span>}
        </div>
      </div>
      <div className="card__content">
        <ul className="list">
          {item.highlights.map((h, i) => (
            <li key={i}>{h}</li>
          ))}
        </ul>
        {item.stack && (
          <div className="badges">
            {item.stack.map((s, i) => (
              <span key={i} className="badge">
                {s}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
