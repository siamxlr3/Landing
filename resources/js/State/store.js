import { configureStore } from '@reduxjs/toolkit';
import uiReducer from './uiSlice';

import { operationalApi } from './operationalApi';
import { projectApi } from './ProjectApi';
import { boardApi } from './BoardApi';
import { clientApi } from './ClientApi';
import { contactApi } from './contactApi';
import { aboutApi } from './AboutApi';
import { serviceApi } from './ServiceApi';
import { priceApi } from './PriceApi';
import { aiApi } from './AiApi';

export const store = configureStore({
    reducer: {
        ui: uiReducer,
        [operationalApi.reducerPath]: operationalApi.reducer,
        [projectApi.reducerPath]: projectApi.reducer,
        [boardApi.reducerPath]: boardApi.reducer,
        [clientApi.reducerPath]: clientApi.reducer,
        [contactApi.reducerPath]: contactApi.reducer,
        [aboutApi.reducerPath]: aboutApi.reducer,
        [serviceApi.reducerPath]: serviceApi.reducer,
        [priceApi.reducerPath]: priceApi.reducer,
        [aiApi.reducerPath]: aiApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(
            operationalApi.middleware, 
            projectApi.middleware,
            boardApi.middleware,
            clientApi.middleware,
            contactApi.middleware,
            aboutApi.middleware,
            serviceApi.middleware,
            priceApi.middleware,
            aiApi.middleware
        ),
});

export default store;
