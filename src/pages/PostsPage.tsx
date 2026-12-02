import Add from "@mui/icons-material/Add";
import Button from "@mui/material/Button";
import { useState } from "react";
import PageHeading from "../components/common/PageHeading";
import CreatePostDrawer from "../features/posts/CreatePostDrawer";
import PostsList from "../features/posts/PostsList";

export default function PostsPage() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [page, setPage] = useState(1);

  // Newest posts come first, so a created post always lands on page 1.
  const handleCreated = () => {
    setPage(1);
    setDrawerOpen(false);
  };

  return (
    <>
      <PageHeading
        title="Posts"
        subtitle="Browse everything that has been published."
        action={
          <Button
            variant="contained"
            size="large"
            startIcon={<Add />}
            onClick={() => setDrawerOpen(true)}
            sx={{ alignSelf: { xs: "stretch", sm: "auto" } }}
          >
            Create new post
          </Button>
        }
      />
      <PostsList page={page} onPageChange={setPage} />
      <CreatePostDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onCreated={handleCreated}
      />
    </>
  );
}
