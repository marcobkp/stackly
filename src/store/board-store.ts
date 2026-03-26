import { create } from "zustand";
import type { BoardWithRelations, ColumnWithCards, CardWithRelations, MemberWithUser } from "@/types";

interface BoardState {
  board: BoardWithRelations | null;
  isLoading: boolean;
  activeCardId: string | null;
  searchQuery: string;

  setBoard: (board: BoardWithRelations) => void;
  setLoading: (loading: boolean) => void;
  setActiveCard: (cardId: string | null) => void;
  setSearchQuery: (q: string) => void;

  addMember: (member: MemberWithUser) => void;
  removeMember: (memberId: string) => void;

  addColumn: (column: ColumnWithCards) => void;
  updateColumn: (id: string, data: Partial<ColumnWithCards>) => void;
  deleteColumn: (id: string) => void;
  reorderColumns: (columns: ColumnWithCards[]) => void;

  addCard: (card: CardWithRelations) => void;
  updateCard: (id: string, data: Partial<CardWithRelations>) => void;
  deleteCard: (id: string) => void;
  moveCard: (cardId: string, toColumnId: string, newOrder: number) => void;

  snapshot: BoardWithRelations | null;
  takeSnapshot: () => void;
  rollback: () => void;
}

export const useBoardStore = create<BoardState>((set, get) => ({
  board: null,
  isLoading: false,
  activeCardId: null,
  searchQuery: "",
  snapshot: null,

  setBoard: (board) => set({ board }),
  setLoading: (isLoading) => set({ isLoading }),
  setActiveCard: (activeCardId) => set({ activeCardId }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),

  addMember: (member) =>
    set((state) => {
      if (!state.board) return state;
      return { board: { ...state.board, members: [...state.board.members, member] } };
    }),

  removeMember: (memberId) =>
    set((state) => {
      if (!state.board) return state;
      return { board: { ...state.board, members: state.board.members.filter((m) => m.id !== memberId) } };
    }),

  takeSnapshot: () => set({ snapshot: get().board }),
  rollback: () => {
    const { snapshot } = get();
    if (snapshot) set({ board: snapshot, snapshot: null });
  },

  addColumn: (column) =>
    set((state) => {
      if (!state.board) return state;
      return { board: { ...state.board, columns: [...state.board.columns, column] } };
    }),

  updateColumn: (id, data) =>
    set((state) => {
      if (!state.board) return state;
      return {
        board: {
          ...state.board,
          columns: state.board.columns.map((col) =>
            col.id === id ? { ...col, ...data } : col
          ),
        },
      };
    }),

  deleteColumn: (id) =>
    set((state) => {
      if (!state.board) return state;
      return {
        board: {
          ...state.board,
          columns: state.board.columns.filter((col) => col.id !== id),
        },
      };
    }),

  reorderColumns: (columns) =>
    set((state) => {
      if (!state.board) return state;
      return { board: { ...state.board, columns } };
    }),

  addCard: (card) =>
    set((state) => {
      if (!state.board) return state;
      return {
        board: {
          ...state.board,
          columns: state.board.columns.map((col) =>
            col.id === card.columnId
              ? { ...col, cards: [...col.cards, card] }
              : col
          ),
        },
      };
    }),

  updateCard: (id, data) =>
    set((state) => {
      if (!state.board) return state;
      return {
        board: {
          ...state.board,
          columns: state.board.columns.map((col) => ({
            ...col,
            cards: col.cards.map((card) =>
              card.id === id ? { ...card, ...data } : card
            ),
          })),
        },
      };
    }),

  deleteCard: (id) =>
    set((state) => {
      if (!state.board) return state;
      return {
        board: {
          ...state.board,
          columns: state.board.columns.map((col) => ({
            ...col,
            cards: col.cards.filter((card) => card.id !== id),
          })),
        },
      };
    }),

  moveCard: (cardId, toColumnId, newOrder) =>
    set((state) => {
      if (!state.board) return state;
      let movedCard: CardWithRelations | null = null;

      const columnsWithoutCard = state.board.columns.map((col) => ({
        ...col,
        cards: col.cards.filter((card) => {
          if (card.id === cardId) { movedCard = card; return false; }
          return true;
        }),
      }));

      if (!movedCard) return state;
      const foundCard: CardWithRelations = movedCard;

      const updatedCard = { ...foundCard, columnId: toColumnId, order: newOrder };

      const finalColumns = columnsWithoutCard.map((col) => {
        if (col.id !== toColumnId) return col;
        const insertIndex = col.cards.findIndex((c) => c.order > newOrder);
        const newCards = [...col.cards];
        if (insertIndex === -1) newCards.push(updatedCard);
        else newCards.splice(insertIndex, 0, updatedCard);
        return { ...col, cards: newCards };
      });

      return { board: { ...state.board, columns: finalColumns } };
    }),
}));
