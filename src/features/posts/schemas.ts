import { z } from "zod";

export const postSchema = z.object({
  id: z.union([z.string(), z.number()]),
  title: z.string(),
  summary: z.string(),
  imageUrl: z.url().optional(),
  author: z.string().optional(),
  publishedAt: z.string().optional(),
  featured: z.boolean().default(false),
});

export const paginatedPostsSchema = z.object({
  data: z.array(postSchema),
  pages: z.number(),
  prev: z.number().nullable(),
  next: z.number().nullable(),
});

export type Post = z.infer<typeof postSchema>;
export type PostsPage = { posts: Post[]; pages: number };
