import React from "react";

type Props = { icon?: React.ReactNode; children: React.ReactNode };
export function SectionTitle({ icon, children }: Props) {
  return (
    <div className="section-title">
      <div className="section-title__icon">{icon}</div>
      <h2 className="section-title__text">{children}</h2>
    </div>
  );
}
