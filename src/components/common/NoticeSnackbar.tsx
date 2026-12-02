import Alert from "@mui/material/Alert";
import Portal from "@mui/material/Portal";
import Snackbar from "@mui/material/Snackbar";
import type { SnackbarCloseReason } from "@mui/material/Snackbar";
import type { NoticeState } from "./useNotice";

const AUTO_HIDE_MS = { success: 4000, error: 6000 } as const;

type NoticeSnackbarProps = NoticeState & { onClose: () => void };

// Rendered in a Portal so it is not hidden from assistive tech by an open modal's aria-hidden.
export default function NoticeSnackbar({
  id,
  open,
  severity,
  message,
  onClose,
}: NoticeSnackbarProps) {
  const handleClose = (_: unknown, reason?: SnackbarCloseReason) => {
    if (reason !== "clickaway") onClose();
  };

  return (
    <Portal>
      <Snackbar
        key={id}
        open={open}
        autoHideDuration={AUTO_HIDE_MS[severity]}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        // On narrow screens the drawer is full width; keep the message above its footer buttons.
        sx={{ bottom: { xs: 96, sm: 24 } }}
      >
        <Alert
          severity={severity}
          variant="filled"
          onClose={onClose}
          sx={{ width: "100%" }}
        >
          {message}
        </Alert>
      </Snackbar>
    </Portal>
  );
}
