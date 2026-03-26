import { create } from "zustand";

interface UIState {
  isCardModalOpen: boolean;
  activeCardId: string | null;
  isCreateBoardOpen: boolean;
  isInviteOpen: boolean;

  openCardModal: (cardId: string) => void;
  closeCardModal: () => void;
  openCreateBoard: () => void;
  closeCreateBoard: () => void;
  openInvite: () => void;
  closeInvite: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  isCardModalOpen: false,
  activeCardId: null,
  isCreateBoardOpen: false,
  isInviteOpen: false,

  openCardModal: (cardId) => set({ isCardModalOpen: true, activeCardId: cardId }),
  closeCardModal: () => set({ isCardModalOpen: false, activeCardId: null }),
  openCreateBoard: () => set({ isCreateBoardOpen: true }),
  closeCreateBoard: () => set({ isCreateBoardOpen: false }),
  openInvite: () => set({ isInviteOpen: true }),
  closeInvite: () => set({ isInviteOpen: false }),
}));
