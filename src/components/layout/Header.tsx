import React from "react";

export function Header() {
  return (
    <header className="header">
      <div className="container header__bar">
        <a href="#home" className="brand">
          Azamat Bekmuratov
        </a>
        <nav className="nav">
          <a className="nav__link" href="#home">
            Home
          </a>
          <a className="nav__link" href="#about">
            About
          </a>
          <a className="nav__link" href="#experience">
            Experience
          </a>
          <a className="nav__link" href="#projects">
            Projects
          </a>
          <a className="btn btn--outline nav__cta" href="#contact">
            Get in contact
          </a>
        </nav>
      </div>
    </header>
  );
}
