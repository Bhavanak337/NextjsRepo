import React from "react";

interface MenuCardProps {
  name: string;
  description: string;
}

const MenuCard: React.FC<MenuCardProps> = ({ name, description }) => (
  <article className="menu-card">
    <h3>{name}</h3>
    <p>{description}</p>
  </article>
);

export default MenuCard;
