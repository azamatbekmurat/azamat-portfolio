import React from "react";

export function Footer() {
  return (
    <footer className="footer">
      <p className="muted">
        © {new Date().getFullYear()} Azamat Bekmuratov. All rights reserved.
      </p>
    </footer>
  );
}
