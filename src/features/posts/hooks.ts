import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getFeaturedPosts, getPostsPage } from "./api";

export function useFeaturedPosts() {
  return useQuery({
    queryKey: ["posts", "featured"],
    queryFn: getFeaturedPosts,
  });
}

export function usePostsPage(page: number) {
  return useQuery({
    queryKey: ["posts", "page", page],
    queryFn: () => getPostsPage(page),
    placeholderData: keepPreviousData,
  });
}
