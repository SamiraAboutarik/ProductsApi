import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "../features/productSlice";
import ProductItem from "./ProductItem";

describe("ProductItem", () => {
  const store = configureStore({ reducer: { products: productsReducer } });
  const product = { id: 1, name: "PC", category: "Tech", price: 1200, description: "PC performant" };
  const onEdit = jest.fn();

  const renderItem = () =>
    render(
      <Provider store={store}>
        <ProductItem product={product} onEdit={onEdit} />
      </Provider>
    );

  it("renders product info", () => {
    renderItem();
    expect(screen.getByText("PC")).toBeInTheDocument();
    expect(screen.getByText(/Tech • 1200 €/i)).toBeInTheDocument();
    expect(screen.getByText("PC performant")).toBeInTheDocument();
  });

  it("calls onEdit when edit button is clicked", () => {
    renderItem();
    fireEvent.click(screen.getByRole("button", { name: /✏️ Éditer/i }));
    expect(onEdit).toHaveBeenCalledWith(product);
  });
});
