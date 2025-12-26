import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import ProductItem from "./ProductItem";
import { fetchProducts } from "../features/productSlice";

const ProductList = ({ onEdit }) => {
  const dispatch = useDispatch();
  const { items, search, category, minPrice, maxPrice, status } = useSelector((state) => state.products);

  // ⚡ fetch products when component mounts
  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [dispatch, status]);

  const filteredProducts = items.filter((product) => {
    const matchName = product.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "" || product.category === category;
    const matchMinPrice = !minPrice || product.price >= Number(minPrice);
    const matchMaxPrice = !maxPrice || product.price <= Number(maxPrice);
    return matchName && matchCategory && matchMinPrice && matchMaxPrice;
  });

  if (status === "loading") return <p>Chargement des produits...</p>;
  if (status === "failed") return <p>Erreur lors du chargement des produits.</p>;
  if (filteredProducts.length === 0) return <p className="text-muted">Aucun produit ne correspond aux filtres.</p>;

  return (
    <div>
      {filteredProducts.map((product) => (
        <ProductItem key={product.id} product={product} onEdit={onEdit} />
      ))}
    </div>
  );
};

export default ProductList;
