import { create } from "zustand";

export interface uiStore {
    isLoader: boolean;
    setIsLoader: (isOpen: boolean) => void;
}

export const useUiStore = create((set) => ({
  isLoader: false,

  setIsLoader: (isOpen: boolean) => set({ isLoader: isOpen }),
}));