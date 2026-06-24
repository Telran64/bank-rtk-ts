import {createSlice} from "@reduxjs/toolkit";
import {fetchQuote} from "../api/quoteApi.ts";

const quoteSlice = createSlice({
    name: 'quote',
    initialState: 'Winter is coming...',
    reducers: {},
    extraReducers: builder => {
        builder
            .addCase(fetchQuote.pending, () => 'Fetching quote...')
            .addCase(fetchQuote.fulfilled, (_, action) => action.payload)
            .addCase(fetchQuote.rejected, () => 'Failed to fetch quote. Please try again later.')
    }
})

export default quoteSlice.reducer;