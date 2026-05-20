import {createSlice, createAsyncThunk} from "@reduxjs/toolkit";
import { loginUser } from "./authAPI";

export const login = createAsyncThunk(
    "auth/login",
    async (data, thunkAPI) => {
        try {
            return await loginUser(data);
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response.data);
        }
    }
);

const authSlice = createSlice({
    name: "auth",
    initialState: {
        user: null,
        token: localStorage.getItem("token") || null,
        loading: false,
        error: null,
    },

    reducers: {
        logout: (state) => {
            state.user = null;
            state.token = null;
            localStorage.removeItem("token");
        },
    },

    extraReducers: (bulider) => {
        bulider
        .addCase(login.pending, (state) => {
            state.loading = true;
        })

        .addCase(login.fulfilled, (state, action) => {
            state.loading = false;
            state.user = action.payload;
            state.token = action.payload.token;

            localStorage.setItem("token", action.payload.token);
        })

        .addCase(login.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload.message;
        });
    },
});

export const {logout} = authSlice.actions;
export default authSlice.reducer;