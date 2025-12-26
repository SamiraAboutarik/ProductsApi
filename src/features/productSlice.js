import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// // URL de l'API JSON
// const API_URL = "https://github.dev/Kolzsticks/Free-Ecommerce-Products-Api/main/products.json";

// // 1️⃣ fetchProducts : récupérer tous les produits
// export const fetchProducts = createAsyncThunk(
//   "products/fetch",
//   async () => {
//     const response = await axios.get(API_URL);
//     return response.data; // retourne les produits
//   }
// );
// Données locales simulées
const mockProducts = [
  { id: 1, name: "PC Portable", category: "Tech", price: 1200, description: "PC performant pour dev" },
  { id: 2, name: "Smartphone", category: "Tech", price: 800, description: "Android dernière génération" },
  { id: 3, name: "Casque Audio", category: "Accessoires", price: 150, description: "Casque Bluetooth" },
  { id: 4, name: "Tasse Café", category: "Maison", price: 12, description: "Tasse pour café ou thé" },
  { id: 5, name: "Clé USB", category: "Tech", price: 20, description: "32GB USB 3.0" }
];

export const fetchProducts = createAsyncThunk(
  "products/fetch",
  async () => {
    return mockProducts;
  }
);

export const addProduct = createAsyncThunk(
  "products/add",
  async (product) => {
    return { ...product, id: Date.now() };
  }
);


export const deleteProduct = createAsyncThunk(
  "products/delete",
  async (id) => id 
);


export const editProduct = createAsyncThunk(
  "products/edit",
  async (product) => product 
);

// 5️⃣ Le slice
const productSlice = createSlice({
  name: "products",
  initialState: {
    items: [],
    search: "",
    category: "",
    minPrice: "",
    maxPrice: "",
    status: "idle", 
  },
  reducers: {
    setSearch: (state, action) => { state.search = action.payload; },
    setCategory: (state, action) => { state.category = action.payload; },
    setMinPrice: (state, action) => { state.minPrice = action.payload; },
    setMaxPrice: (state, action) => { state.maxPrice = action.payload; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => { state.status = "loading"; })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.items = action.payload;
        state.status = "succeeded";
      })
      .addCase(fetchProducts.rejected, (state) => { state.status = "failed"; })

      .addCase(addProduct.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.items = state.items.filter(p => p.id !== action.payload);
      })
      .addCase(editProduct.fulfilled, (state, action) => {
        const index = state.items.findIndex(p => p.id === action.payload.id);
        if (index !== -1) state.items[index] = action.payload;
      });
  },
});

export const { setSearch, setCategory, setMinPrice, setMaxPrice } = productSlice.actions;

export default productSlice.reducer;
