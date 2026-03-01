import { configureStore } from '@reduxjs/toolkit';
import guitarReducer from './guitarSlice';
import userReducer from './userSlice';

const store = configureStore({
    reducer: {
        guitars: guitarReducer,
        user: userReducer,
    },
});

export default store;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;