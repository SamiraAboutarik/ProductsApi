import React from "react";
import { useDispatch } from "react-redux";
import { setSearch, setCategory, setMinPrice, setMaxPrice } from "../features/productSlice";

const SearchFilter = () => {
  const dispatch = useDispatch();

  return (
    <div className="search-filter-card">
      <h5 className="filter-title">🔍 Filtres</h5>

      <input
        type="text"
        placeholder="Recherche par nom"
        className="filter-input"
        onChange={(e) => dispatch(setSearch(e.target.value))}
      />

      <select
        className="filter-select"
        onChange={(e) => dispatch(setCategory(e.target.value))}
      >
        <option value="">Toutes catégories</option>
        <option value="Tech">Tech</option>
        <option value="Accessoires">Accessoires</option>
        <option value="Food">Food</option>
        <option value="Maison">Maison</option>
      </select>

      <h6 className="price-title">Prix (€)</h6>

      <input
        type="number"
        placeholder="Min"
        className="filter-input"
        onChange={(e) => dispatch(setMinPrice(e.target.value))}
      />

      <input
        type="number"
        placeholder="Max"
        className="filter-input"
        onChange={(e) => dispatch(setMaxPrice(e.target.value))}
      />
    </div>
  );
};

export default SearchFilter;
