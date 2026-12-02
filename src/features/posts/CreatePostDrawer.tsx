import Close from "@mui/icons-material/Close";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { FormProvider } from "react-hook-form";
import NoticeSnackbar from "../../components/common/NoticeSnackbar";
import CreatePostFields from "./CreatePostFields";
import CreatePostFooter from "./CreatePostFooter";
import { useCreatePostForm } from "./useCreatePostForm";

const TITLE_ID = "create-post-title";

type CreatePostDrawerProps = {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
};

// Stays mounted by its parent so a save and its snackbar outlive the drawer closing.
export default function CreatePostDrawer({
  open,
  onClose,
  onCreated,
}: CreatePostDrawerProps) {
  const {
    form,
    submit,
    resetForm,
    focusTitle,
    discardInput,
    isSaving,
    notice,
    closeNotice,
  } = useCreatePostForm({ onCreated });

  return (
    <>
      <Drawer
        anchor="right"
        open={open}
        onClose={onClose}
        slotProps={{
          transition: { onEntered: focusTitle, onExited: discardInput },
          paper: {
            role: "dialog",
            "aria-modal": true,
            "aria-labelledby": TITLE_ID,
            sx: { width: { xs: "100%", sm: 480 } },
          },
        }}
      >
        <FormProvider {...form}>
          <Box
            component="form"
            noValidate
            onSubmit={submit}
            sx={{ display: "flex", flexDirection: "column", height: "100%" }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                px: 3,
                py: 2,
                borderBottom: 1,
                borderColor: "divider",
              }}
            >
              <Typography id={TITLE_ID} variant="h2" component="h2">
                Create new post
              </Typography>
              <IconButton
                aria-label="Close create post drawer"
                edge="end"
                onClick={onClose}
              >
                <Close />
              </IconButton>
            </Box>

            <Box sx={{ flex: 1, overflowY: "auto", px: 3, py: 3 }}>
              <CreatePostFields />
            </Box>

            <CreatePostFooter isSaving={isSaving} onReset={resetForm} />
          </Box>
        </FormProvider>
      </Drawer>
      <NoticeSnackbar {...notice} onClose={closeNotice} />
    </>
  );
}
