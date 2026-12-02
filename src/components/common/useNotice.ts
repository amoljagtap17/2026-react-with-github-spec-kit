import { useState } from "react";

export type NoticeSeverity = "success" | "error";

export type NoticeState = {
  id: number;
  open: boolean;
  severity: NoticeSeverity;
  message: string;
};

const INITIAL_NOTICE: NoticeState = {
  id: 0,
  open: false,
  severity: "success",
  message: "",
};

export function useNotice() {
  const [notice, setNotice] = useState(INITIAL_NOTICE);

  // A new id remounts the snackbar so a newer notice replaces the old one and restarts its timer.
  const showNotice = (severity: NoticeSeverity, message: string) =>
    setNotice((current) => ({
      id: current.id + 1,
      open: true,
      severity,
      message,
    }));

  // Keep the message while the snackbar animates out.
  const closeNotice = () =>
    setNotice((current) => ({ ...current, open: false }));

  return { notice, showNotice, closeNotice };
}
