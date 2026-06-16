import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    selectedTemplateId: 1,
};

const templateSlice = createSlice({
    name: "template",
    initialState,
    reducers: {
        setSelectedTemplate(state, action) {
            state.selectedTemplateId = action.payload;
        },
    },
});

export default templateSlice.reducer;
export const { setSelectedTemplate } = templateSlice.actions;
