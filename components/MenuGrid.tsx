import React from "react";
import MenuCard from "./MenuCard";

const menuItems = [
  {
    name: "Garden breakfast",
    description: "Eggs, greens, sourdough, and house herb butter."
  },
  {
    name: "Honey oat waffles",
    description: "Cinnamon oats, fresh berries, and local honey."
  },
  {
    name: "Roasted tomato toast",
    description: "Slow tomatoes, whipped ricotta, and basil."
  }
];

export default function MenuGrid() {
  return (
    <section id="menu" className="section" aria-labelledby="menu-heading">
      <h2 id="menu-heading">Popular picks</h2>
      <div className="menu-grid">
        {menuItems.map((item) => (
          <MenuCard key={item.name} name={item.name} description={item.description} />
        ))}
      </div>
    </section>
  );
}
