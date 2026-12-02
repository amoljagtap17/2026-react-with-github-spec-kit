import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { useFormState } from "react-hook-form";

type CreatePostFooterProps = {
  isSaving: boolean;
  onReset: () => void;
};

export default function CreatePostFooter({
  isSaving,
  onReset,
}: CreatePostFooterProps) {
  const { isValid, isDirty } = useFormState();

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "flex-end",
        gap: 1.5,
        px: 3,
        py: 2,
        borderTop: 1,
        borderColor: "divider",
      }}
    >
      <Button
        type="button"
        variant="outlined"
        onClick={onReset}
        disabled={!isDirty || isSaving}
      >
        Reset
      </Button>
      <Button type="submit" variant="contained" disabled={!isValid || isSaving}>
        Create post
      </Button>
    </Box>
  );
}
