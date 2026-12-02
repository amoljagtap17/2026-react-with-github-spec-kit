import Add from "@mui/icons-material/Add";
import Button from "@mui/material/Button";
import { Link as RouterLink } from "react-router";
import PageHeading from "../components/common/PageHeading";
import PostsList from "../features/posts/PostsList";

export default function PostsPage() {
  return (
    <>
      <PageHeading
        title="Posts"
        subtitle="Browse everything that has been published."
        action={
          <Button
            component={RouterLink}
            to="/posts/new"
            variant="contained"
            size="large"
            startIcon={<Add />}
            sx={{ alignSelf: { xs: "stretch", sm: "auto" } }}
          >
            Create new post
          </Button>
        }
      />
      <PostsList />
    </>
  );
}
