import React from "react";

export function Hero({ myImage }: { myImage: string }) {
  return (
    <section id="home" className="section">
      <div className="container grid grid--2col">
        <div>
          <h1 className="hero__title">
            Hey, I'm <span className="text-primary">Azamat</span>{" "}
            <span role="img" aria-label="wave">
              👋
            </span>
          </h1>
          <p className="lead muted">
            I'm a software engineer focused on React, TypeScript, and .NET. I
            design and ship end‑to‑end features, improve developer workflows,
            and build reliable, delightful user experiences.
          </p>
          <div className="actions">
            <a href="#about" className="btn">
              Learn more
            </a>
            <a href="#contact" className="btn btn--outline">
              Get in contact
            </a>
          </div>
        </div>
        <div>
          <img
            src={myImage}
            alt="Azamat working at a laptop"
            className="hero__image"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
