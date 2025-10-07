import type { AppDispatch, RootState } from './index';

// Import React Redux hooks using CommonJS require syntax temporarily
const ReactRedux = require('react-redux');

// Use throughout your app instead of plain `useDispatch` and `useSelector`
export const useAppDispatch = () => {
    const dispatch = ReactRedux.useDispatch();
    return dispatch as AppDispatch;
};

export const useAppSelector = <T>(selector: (state: RootState) => T): T => {
    return ReactRedux.useSelector(selector);
};