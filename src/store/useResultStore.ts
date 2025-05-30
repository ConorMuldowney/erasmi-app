import { create } from 'zustand';

type ResultState = {
  result: string;
  setResult: (result: string) => void;
  resetResult: () => void;
};

const useResultStore = create<ResultState>((set) => ({
  result: '',
  setResult: (result) => set({ result }),
  resetResult: () => set({ result: '' }),
}));

export default useResultStore;