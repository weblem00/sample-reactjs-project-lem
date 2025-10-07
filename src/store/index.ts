import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';

// Define types
interface CounterState {
    value: number;
}

const initialState: CounterState = {
    value: 0
};

// Redux slice example
const counterSlice = createSlice({
    name: 'counter',
    initialState,
    reducers: {
        increment: (state) => {
            state.value += 1;
        },
        decrement: (state) => {
            state.value -= 1;
        },
        incrementByAmount: (state, action: PayloadAction<number>) => {
            state.value += action.payload;
        }
    }
});

export const { increment, decrement, incrementByAmount } = counterSlice.actions;

// Redux store
const store = configureStore({
    reducer: {
        counter: counterSlice.reducer
    }
});

// Define RootState and AppDispatch types after store creation
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;