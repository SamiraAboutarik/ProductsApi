import reducer, {
  setSearch,
  setCategory,
  setMinPrice,
  setMaxPrice,
  fetchProducts,
  addProduct,
  deleteProduct,
  editProduct,
} from "./productSlice";

describe("productSlice reducers", () => {
  const initialState = {
    items: [],
    search: "",
    category: "",
    minPrice: "",
    maxPrice: "",
    status: "idle",
  };

  it("should return initial state", () => {
    expect(reducer(undefined, { type: "unknown" })).toEqual(initialState);
  });

  it("should handle setSearch", () => {
    const nextState = reducer(initialState, setSearch("PC"));
    expect(nextState.search).toBe("PC");
  });

  it("should handle setCategory", () => {
    const nextState = reducer(initialState, setCategory("Tech"));
    expect(nextState.category).toBe("Tech");
  });

  it("should handle setMinPrice", () => {
    const nextState = reducer(initialState, setMinPrice("100"));
    expect(nextState.minPrice).toBe("100");
  });

  it("should handle setMaxPrice", () => {
    const nextState = reducer(initialState, setMaxPrice("1000"));
    expect(nextState.maxPrice).toBe("1000");
  });
});
