import { z } from "zod";

export const profileSchema = z.object({
  name: z.string().optional(),
  avatarUrl: z.url().optional(),
  bio: z.string().optional(),
});

export type Profile = z.infer<typeof profileSchema>;
