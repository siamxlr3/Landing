import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    sidebarOpen: true,
    breadcrumbs: [{ name: 'Dashboard', path: '/dashboard' }],
    theme: 'light',
};

export const uiSlice = createSlice({
    name: 'ui',
    initialState,
    reducers: {
        toggleSidebar: (state) => {
            state.sidebarOpen = !state.sidebarOpen;
        },
        setSidebar: (state, action) => {
            state.sidebarOpen = action.payload;
        },
        setBreadcrumbs: (state, action) => {
            state.breadcrumbs = action.payload;
        },
        toggleTheme: (state) => {
            state.theme = state.theme === 'light' ? 'dark' : 'light';
        },
    },
});

export const { toggleSidebar, setSidebar, setBreadcrumbs, toggleTheme } = uiSlice.actions;

export default uiSlice.reducer;
