import { z } from "zod";

export const createColumnSchema = z.object({
  title: z.string().min(1, "Title is required").max(100),
  boardId: z.string().min(1),
  order: z.number().optional(),
});

export const updateColumnSchema = z.object({
  title: z.string().min(1).max(100).optional(),
  order: z.number().optional(),
  color: z.string().nullable().optional(),
});

export const reorderColumnsSchema = z.object({
  columns: z.array(z.object({ id: z.string(), order: z.number() })),
});

export type CreateColumnInput = z.infer<typeof createColumnSchema>;
export type UpdateColumnInput = z.infer<typeof updateColumnSchema>;
