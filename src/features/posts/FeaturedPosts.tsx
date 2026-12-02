import Box from "@mui/material/Box";
import EmptyState from "../../components/common/EmptyState";
import ErrorState from "../../components/common/ErrorState";
import LoadingState from "../../components/common/LoadingState";
import { cardGridSx } from "../../components/common/cardGridSx";
import { FEATURED_POSTS_LIMIT } from "./api";
import { useFeaturedPosts } from "./hooks";
import PostCard from "./PostCard";

export default function FeaturedPosts() {
  const { data, isPending, isError, refetch } = useFeaturedPosts();

  if (isPending) return <LoadingState count={FEATURED_POSTS_LIMIT} />;
  if (isError) {
    return (
      <ErrorState
        message="Featured posts are unavailable right now."
        onRetry={() => refetch()}
      />
    );
  }
  if (data.length === 0) {
    return (
      <EmptyState
        title="No featured posts yet"
        message="Check back soon, new stories are on their way."
      />
    );
  }

  return (
    <Box sx={cardGridSx}>
      {data.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </Box>
  );
}
