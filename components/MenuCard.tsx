import React from "react";

interface MenuCardProps {
  name: string;
  description: string;
}

export default function MenuCard({ name, description }: MenuCardProps) {
  return (
    <article className="menu-card">
      <h3>{name}</h3>
      <p>{description}</p>
    </article>
  );
}
