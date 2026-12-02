import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{ borderTop: 1, borderColor: "divider", mt: { xs: 4, md: 8 } }}
    >
      <Container
        maxWidth="xl"
        sx={{
          py: 3,
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          gap: 1,
        }}
      >
        <Typography variant="body2" color="text.secondary">
          &copy; {new Date().getFullYear()} Inkwell. All rights reserved.
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Stories, ideas, and notes worth sharing.
        </Typography>
      </Container>
    </Box>
  );
}
