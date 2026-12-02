import Box from "@mui/material/Box";
import Pagination from "@mui/material/Pagination";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import { useState } from "react";
import EmptyState from "../../components/common/EmptyState";
import ErrorState from "../../components/common/ErrorState";
import LoadingState from "../../components/common/LoadingState";
import { cardGridSx } from "../../components/common/cardGridSx";
import { POSTS_PER_PAGE } from "./api";
import { usePostsPage } from "./hooks";
import PostCard from "./PostCard";

export default function PostsList() {
  const [page, setPage] = useState(1);
  const theme = useTheme();
  const compact = useMediaQuery(theme.breakpoints.down("sm"));
  const { data, isPending, isError, isPlaceholderData, refetch } =
    usePostsPage(page);

  if (isPending) return <LoadingState count={POSTS_PER_PAGE} />;
  if (isError) {
    return (
      <ErrorState
        message="Posts are unavailable right now."
        onRetry={() => refetch()}
      />
    );
  }

  const lastPage = Math.max(data.pages, 1);
  if (page > lastPage) {
    setPage(lastPage);
  }

  if (data.posts.length === 0 && lastPage === 1) {
    return (
      <EmptyState
        title="No posts yet"
        message="Be the first to write one using the Create new post button."
      />
    );
  }

  return (
    <>
      <Box
        sx={{
          ...cardGridSx,
          opacity: isPlaceholderData ? 0.6 : 1,
          transition: "opacity 150ms",
        }}
        aria-busy={isPlaceholderData}
      >
        {data.posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </Box>
      {lastPage > 1 && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mt: { xs: 4, md: 6 },
          }}
        >
          <Pagination
            count={lastPage}
            page={page}
            color="primary"
            size={compact ? "medium" : "large"}
            siblingCount={compact ? 0 : 1}
            showFirstButton
            showLastButton
            onChange={(_, value) => {
              setPage(value);
              window.scrollTo({ top: 0 });
            }}
          />
        </Box>
      )}
    </>
  );
}
