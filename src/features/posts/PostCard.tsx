import ImageOutlined from "@mui/icons-material/ImageOutlined";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { brandGradient } from "../../theme/gradients";
import { getCategoryLabel } from "./categories";
import type { Post } from "./schemas";

const clamp = (lines: number) => ({
  display: "-webkit-box",
  WebkitLineClamp: lines,
  WebkitBoxOrient: "vertical",
  overflow: "hidden",
  overflowWrap: "anywhere",
});

function formatDate(value?: string) {
  if (!value) return undefined;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return undefined;
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function PostCard({ post }: { post: Post }) {
  const [imageFailed, setImageFailed] = useState(false);
  const date = formatDate(post.publishedAt);
  const meta = [
    post.author,
    post.category && getCategoryLabel(post.category),
    date,
  ]
    .filter(Boolean)
    .join(" · ");
  const excerpt = post.summary ?? post.content;

  return (
    <Card
      component="article"
      sx={{ height: "100%", display: "flex", flexDirection: "column" }}
    >
      {post.imageUrl && !imageFailed ? (
        <CardMedia
          component="img"
          image={post.imageUrl}
          alt=""
          loading="lazy"
          onError={() => setImageFailed(true)}
          sx={{ aspectRatio: "16 / 9", objectFit: "cover" }}
        />
      ) : (
        <Box
          aria-hidden
          sx={(theme) => ({
            aspectRatio: "16 / 9",
            display: "grid",
            placeItems: "center",
            color: "common.white",
            backgroundImage: brandGradient(theme),
          })}
        >
          <ImageOutlined sx={{ fontSize: 48, opacity: 0.85 }} />
        </Box>
      )}
      <CardContent
        sx={{ flex: 1, display: "flex", flexDirection: "column", gap: 1 }}
      >
        {meta && (
          <Typography variant="caption" color="text.secondary">
            {meta}
          </Typography>
        )}
        <Typography variant="h3" component="h3" sx={clamp(2)}>
          {post.title}
        </Typography>
        <Typography color="text.secondary" sx={clamp(3)}>
          {excerpt}
        </Typography>
      </CardContent>
    </Card>
  );
}
