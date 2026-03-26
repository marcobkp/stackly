import { z } from "zod";

export const createCardSchema = z.object({
  title: z.string().min(1, "Title is required").max(200),
  columnId: z.string().min(1),
  order: z.number().optional(),
});

export const updateCardSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  description: z.string().max(5000).nullable().optional(),
  dueDate: z.string().nullable().optional(),
  priority: z.enum(["NONE", "LOW", "MEDIUM", "HIGH", "URGENT"]).optional(),
  columnId: z.string().optional(),
  order: z.number().optional(),
  archived: z.boolean().optional(),
});

export const moveCardSchema = z.object({
  columnId: z.string(),
  order: z.number(),
});

export const createCommentSchema = z.object({
  body: z.string().min(1, "Comment cannot be empty").max(2000),
});

export type CreateCardInput = z.infer<typeof createCardSchema>;
export type UpdateCardInput = z.infer<typeof updateCardSchema>;
export type MoveCardInput = z.infer<typeof moveCardSchema>;
export type CreateCommentInput = z.infer<typeof createCommentSchema>;
