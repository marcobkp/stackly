export type BoardWithRelations = {
  id: string;
  title: string;
  description: string | null;
  background: string;
  isPublic: boolean;
  ownerId: string;
  createdAt: Date;
  updatedAt: Date;
  owner: UserBasic;
  members: MemberWithUser[];
  columns: ColumnWithCards[];
  labels: LabelType[];
};

export type ColumnWithCards = {
  id: string;
  title: string;
  order: number;
  color: string | null;
  boardId: string;
  createdAt: Date;
  updatedAt: Date;
  cards: CardWithRelations[];
};

export type CardWithRelations = {
  id: string;
  title: string;
  description: string | null;
  order: number;
  dueDate: Date | null;
  priority: string;
  archived: boolean;
  columnId: string;
  createdAt: Date;
  updatedAt: Date;
  assignees: UserBasic[];
  labels: LabelType[];
  checklists: ChecklistWithItems[];
  comments: CommentWithUser[];
  attachments: AttachmentType[];
  _count?: {
    comments: number;
    attachments: number;
    checklists: number;
  };
};

export type UserBasic = {
  id: string;
  name: string | null;
  email: string;
  image: string | null;
};

export type MemberWithUser = {
  id: string;
  role: string;
  userId: string;
  boardId: string;
  user: UserBasic;
};

export type LabelType = {
  id: string;
  name: string;
  color: string;
  boardId: string;
};

export type ChecklistWithItems = {
  id: string;
  title: string;
  cardId: string;
  items: ChecklistItemType[];
};

export type ChecklistItemType = {
  id: string;
  text: string;
  isCompleted: boolean;
  order: number;
  checklistId: string;
};

export type CommentWithUser = {
  id: string;
  body: string;
  cardId: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
  user: UserBasic;
};

export type AttachmentType = {
  id: string;
  name: string;
  url: string;
  mimeType: string;
  size: number;
  cardId: string;
  createdAt: Date;
};

export type BoardSummary = {
  id: string;
  title: string;
  description: string | null;
  background: string;
  isPublic: boolean;
  ownerId: string;
  createdAt: Date;
  updatedAt: Date;
  _count: {
    columns: number;
    members: number;
  };
  members: MemberWithUser[];
};

export type DragType = "card" | "column";

export type DragData = {
  type: DragType;
  card?: CardWithRelations;
  column?: ColumnWithCards;
  columnId?: string;
};
