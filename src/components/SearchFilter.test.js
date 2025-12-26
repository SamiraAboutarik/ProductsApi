import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "../features/productSlice";
import SearchFilter from "./SearchFilter";

describe("SearchFilter", () => {
  const store = configureStore({ reducer: { products: productsReducer } });

  it("renders all inputs", () => {
    render(
      <Provider store={store}>
        <SearchFilter />
      </Provider>
    );
    expect(screen.getByPlaceholderText(/Recherche par nom/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Min/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Max/i)).toBeInTheDocument();
  });

  it("allows typing in search input", () => {
    render(
      <Provider store={store}>
        <SearchFilter />
      </Provider>
    );

    fireEvent.change(screen.getByPlaceholderText(/Recherche par nom/i), { target: { value: "PC" } });
    expect(store.getState().products.search).toBe("PC");
  });
});
