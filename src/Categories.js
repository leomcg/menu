import React from "react";

const Categories = ({ filterItems, categories }) => {
  return (
    <div className="btn-container">
      <button className="filter-btn" onClick={() => filterItems("all")}>
        all
      </button>
      {categories.map((cat) => (
        <button className="filter-btn" onClick={() => filterItems(cat)}>
          {cat}
        </button>
      ))}
    </div>
  );
};

export default Categories;
