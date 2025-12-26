import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "../features/productSlice";
import ProductList from "./ProductList";

describe("ProductList - message vide", () => {
  it("shows message when no products match", () => {
    const store = configureStore({
      reducer: { products: productsReducer },
      preloadedState: {
        products: {
          items: [], // aucun produit
          search: "",
          category: "",
          minPrice: "",
          maxPrice: "",
          status: "idle",
        },
      },
    });

    render(
      <Provider store={store}>
        <ProductList onEdit={jest.fn()} />
      </Provider>
    );

    expect(
      screen.getByText(/Aucun produit ne correspond aux filtres/i)
    ).toBeInTheDocument();
  });
});
