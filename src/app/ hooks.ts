
import type { RootState, AppDispatch } from './store';
import {type TypedUseSelectorHook, useDispatch, useSelector} from "react-redux";

// Типизированные хуки для использования Redux в компонентах
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;