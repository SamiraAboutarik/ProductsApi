import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addProduct, editProduct } from "../features/productSlice";
import { useNavigate, useParams } from "react-router-dom";

const ProductForm = () => {
  const { id } = useParams(); // id du produit à éditer
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.products);

  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    description: "",
  });
  const [errors, setErrors] = useState({});

  // Charger le produit si on est en édition
  useEffect(() => {
    if (id) {
      const product = items.find((p) => p.id === Number(id));
      if (product) setForm(product);
    }
  }, [id, items]);

  // Validation simple
  const validate = () => {
    const newErrors = {};
    if (!form.name) newErrors.name = "Nom obligatoire";
    if (!form.price || Number(form.price) <= 0)
      newErrors.price = "Prix invalide";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = { ...form, price: Number(form.price) };
    if (id) dispatch(editProduct(payload));
    else dispatch(addProduct(payload));

    navigate("/products");
  };

  return (
    <div className="product-form-card card p-4 shadow-sm mb-4">
      <h3 className="form-title text-violet mb-3">
        {id ? "✏️ Modifier produit" : "➕ Ajouter produit"}
      </h3>

      <form onSubmit={handleSubmit}>
        {/* NOM */}
        <div className="mb-3">
          <label className="form-label">Nom</label>
          <input
            type="text"
            className={`form-control ${errors.name ? "is-invalid" : ""}`}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          {errors.name && (
            <div className="invalid-feedback">{errors.name}</div>
          )}
        </div>

        {/* CATÉGORIE */}
        <div className="mb-3">
          <label className="form-label">Catégorie</label>
          <select
            className="form-select"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            <option value="">-- Sélectionner --</option>
            <option value="Tech">Tech</option>
            <option value="Accessoires">Accessoires</option>
            <option value="Food">Food</option>
            <option value="Maison">Maison</option>
          </select>
        </div>

        {/* PRIX */}
        <div className="mb-3">
          <label className="form-label">Prix (€)</label>
          <input
            type="number"
            className={`form-control ${errors.price ? "is-invalid" : ""}`}
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />
          {errors.price && (
            <div className="invalid-feedback">{errors.price}</div>
          )}
        </div>

        {/* DESCRIPTION */}
        <div className="mb-4">
          <label className="form-label">Description</label>
          <textarea
            rows="3"
            className="form-control"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
          />
        </div>

        {/* ACTIONS */}
        <div className="d-flex gap-3">
          <button type="submit" className="btn btn-violet">
            💾 Enregistrer
          </button>
          <button
            type="button"
            className="btn btn-outline-violet"
            onClick={() => navigate("/products")}
          >
            Annuler
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;
