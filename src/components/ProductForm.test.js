import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "../features/productSlice";
import ProductForm from "./ProductForm";

describe("ProductForm", () => {
  const store = configureStore({ reducer: { products: productsReducer } });
  const renderForm = (props = {}) =>
    render(
      <Provider store={store}>
        <ProductForm {...props} />
      </Provider>
    );

  it("renders form fields", () => {
    renderForm();
expect(screen.getByPlaceholderText(/Nom/i)).toBeInTheDocument();
expect(screen.getByLabelText(/Catégorie/i)).toBeInTheDocument();
expect(screen.getByPlaceholderText(/Prix/i)).toBeInTheDocument();
expect(screen.getByPlaceholderText(/Description/i)).toBeInTheDocument();

  });

  it("shows validation errors", () => {
    renderForm();
    fireEvent.click(screen.getByRole("button", { name: /💾 Enregistrer/i }));
    expect(screen.getByText(/Nom obligatoire/i)).toBeInTheDocument();
    expect(screen.getByText(/Prix invalide/i)).toBeInTheDocument();
  });
});
