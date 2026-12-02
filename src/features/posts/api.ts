import { apiClient } from "../../lib/apiClient";
import { paginatedPostsSchema } from "./schemas";
import type { Post, PostsPage } from "./schemas";

export const POSTS_PER_PAGE = 10;
export const FEATURED_POSTS_LIMIT = 6;

export async function getFeaturedPosts(): Promise<Post[]> {
  const response = await apiClient.get("/posts", {
    params: {
      featured: true,
      _page: 1,
      _per_page: FEATURED_POSTS_LIMIT,
      _sort: "-publishedAt",
    },
  });
  return paginatedPostsSchema.parse(response.data).data;
}

export async function getPostsPage(page: number): Promise<PostsPage> {
  const response = await apiClient.get("/posts", {
    params: { _page: page, _per_page: POSTS_PER_PAGE, _sort: "-publishedAt" },
  });
  const parsed = paginatedPostsSchema.parse(response.data);
  return { posts: parsed.data, pages: parsed.pages };
}
