import React from "react";
import { useDispatch } from "react-redux";
import { deleteProduct } from "../features/productSlice";
import { useNavigate } from "react-router-dom";

const ProductItem = ({ product }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <div
      className="product-item-card"
      onClick={() => navigate(`/edit/${product.id}`)}
    >
      <h5 className="product-name">{product.name}</h5>
      <p className="product-meta">
        {product.category} • {product.price} €
      </p>
      <p className="product-desc">{product.description}</p>

      <div className="product-actions">
        <button
          className="btn btn-danger-sm"
          onClick={(e) => {
            e.stopPropagation();
            dispatch(deleteProduct(product.id));
          }}
        >
          🗑️ Supprimer
        </button>

        <button
          className="btn btn-warning-sm"
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/edit/${product.id}`);
          }}
        >
          ✏️ Éditer
        </button>
      </div>
    </div>
  );
};

export default ProductItem;
