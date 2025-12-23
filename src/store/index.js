import { configureStore } from "@reduxjs/toolkit";
import scanReducer from '../features/scan/scanSlice';

export const store = configureStore({
    reducer: {
        scan :scanReducer
    }
})