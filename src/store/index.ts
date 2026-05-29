import { configureStore } from '@reduxjs/toolkit';
import storeReducer from './storeSlice';
import { savePersistedState } from './storage';

export const store = configureStore({
  reducer: {
    store: storeReducer,
  },
});

store.subscribe(() => {
  savePersistedState(store.getState().store);
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
