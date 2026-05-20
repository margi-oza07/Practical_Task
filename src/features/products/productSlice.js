import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getProducts } from "./productAPI";

export const fetchProducts = createAsyncThunk(
    "products/fetchProducts",
    async () => {
        return await getProducts();
    }
);

const productSlice = createSlice({
    name: "products",

    initialState: {
        items: [],
        loading: false,
    },

    reducers: {
        addProduct: (state, action) => {
            state.items.push(action.payload);
        },

        deleteProduct: (state, action) => {
            state.items = state.items.filter(
                (item) => item.id !== action.payload
            );
        },

        updateProduct: (state, action) => {
            const index = state.items.findIndex(
                (items) => item.id === action.payload.id
            );

            state.items[index] = action.payload;
        },
    },

    extraReducers: (builder) => {
        builder
        .addCase(fetchProducts.pending, (state) => {
            state.loading = true;
        })

        .addCase(fetchProducts.fulfilled, (state) => {
            state.loading = false;
            state.items = action.payload;
        });
    },
});

export const {
    addProduct,
    deleteProduct,
    updateProduct,
} = productSlice.actions;

export default productSlice.reducer;