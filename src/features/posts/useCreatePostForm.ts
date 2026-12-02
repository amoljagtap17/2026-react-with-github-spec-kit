import { zodResolver } from "@hookform/resolvers/zod";
import { useRef } from "react";
import type { BaseSyntheticEvent } from "react";
import { useForm } from "react-hook-form";
import type { DefaultValues } from "react-hook-form";
import { useNotice } from "../../components/common/useNotice";
import { useCreatePost } from "./hooks";
import { createPostSchema } from "./schemas";
import type { CreatePostFormValues, CreatePostInput } from "./schemas";

// No category is preselected; the required rule keeps submit disabled until one is chosen.
const DEFAULT_VALUES: DefaultValues<CreatePostFormValues> = {
  title: "",
  content: "",
  featured: false,
};

export const SUCCESS_MESSAGE = "Post created.";
export const ERROR_MESSAGE = "Couldn't create the post. Please try again.";

type Options = { onCreated: () => void };

export function useCreatePostForm({ onCreated }: Options) {
  const form = useForm<CreatePostFormValues, unknown, CreatePostInput>({
    resolver: zodResolver(createPostSchema),
    mode: "onTouched",
    defaultValues: DEFAULT_VALUES,
  });
  const createPost = useCreatePost();
  const { notice, showNotice, closeNotice } = useNotice();
  const { reset, handleSubmit, setFocus } = form;

  // A ref, not isPending: a rapid second submit lands before the re-render
  // that would disable the button.
  const isSubmittingRef = useRef(false);

  const saveValidPost = async (values: CreatePostInput) => {
    if (isSubmittingRef.current) return;
    isSubmittingRef.current = true;
    try {
      await createPost.mutateAsync(values);
    } catch {
      // The drawer stays open and the values are kept so the user can retry.
      showNotice("error", ERROR_MESSAGE);
      return;
    } finally {
      isSubmittingRef.current = false;
    }
    reset();
    showNotice("success", SUCCESS_MESSAGE);
    onCreated();
  };

  const submit = (event?: BaseSyntheticEvent) =>
    handleSubmit(saveValidPost)(event);

  const resetForm = () => reset();

  // Focus is set after the open transition so the modal's focus trap does not
  // blur the field and mark it touched before the user has typed anything.
  const focusTitle = () => setFocus("title");

  // Dismissing the drawer discards the input unless a save is still running,
  // so a save that later fails does not lose what the user typed.
  const discardInput = () => {
    if (!createPost.isPending) reset();
  };

  return {
    form,
    submit,
    resetForm,
    focusTitle,
    discardInput,
    isSaving: createPost.isPending,
    notice,
    closeNotice,
  };
}
