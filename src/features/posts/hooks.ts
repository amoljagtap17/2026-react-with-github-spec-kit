import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { createPost, getFeaturedPosts, getPostsPage } from "./api";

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

export function useCreatePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createPost,
    retry: false,
    // The ["posts"] prefix covers both the featured list and every list page.
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["posts"] }),
  });
}
