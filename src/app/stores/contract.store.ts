import { create } from "zustand";

type ContractStore = {
  selectedContract: number | null;
  setSelectedContract: (selectedContract: number | null) => void;
  clearSelectedContract: () => void;
};

export const useContractStore = create<ContractStore>((set) => ({
  selectedContract: null,
  setSelectedContract: (selectedContract) => set({ selectedContract }),
  clearSelectedContract: () => set({ selectedContract: null }),
}));
