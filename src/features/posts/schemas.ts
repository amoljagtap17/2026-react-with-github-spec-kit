import { z } from "zod";
import { CATEGORY_VALUES } from "./categories";

export const TITLE_MAX_LENGTH = 120;
export const CONTENT_MAX_LENGTH = 5000;

export const postSchema = z.object({
  id: z.union([z.string(), z.number()]),
  title: z.string(),
  summary: z.string().optional(),
  content: z.string().optional(),
  category: z.string().optional(),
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

export const createPostSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Title is required")
    .max(
      TITLE_MAX_LENGTH,
      `Title must be ${TITLE_MAX_LENGTH} characters or fewer`,
    ),
  content: z
    .string()
    .trim()
    .min(1, "Content is required")
    .max(
      CONTENT_MAX_LENGTH,
      `Content must be ${CONTENT_MAX_LENGTH} characters or fewer`,
    ),
  category: z.enum(CATEGORY_VALUES, { error: "Choose a category" }),
  featured: z.boolean(),
});

export type Post = z.infer<typeof postSchema>;
export type PostsPage = { posts: Post[]; pages: number };
export type CreatePostFormValues = z.input<typeof createPostSchema>;
export type CreatePostInput = z.output<typeof createPostSchema>;
