import Stack from "@mui/material/Stack";
import FormCheckbox from "../../components/form/FormCheckbox";
import FormSelect from "../../components/form/FormSelect";
import FormTextArea from "../../components/form/FormTextArea";
import FormTextField from "../../components/form/FormTextField";
import { CATEGORY_OPTIONS } from "./categories";
import type { CreatePostFormValues } from "./schemas";

export default function CreatePostFields() {
  return (
    <Stack spacing={3}>
      <FormTextField<CreatePostFormValues>
        name="title"
        label="Title"
        required
      />
      <FormTextArea<CreatePostFormValues>
        name="content"
        label="Content"
        required
      />
      <FormSelect<CreatePostFormValues>
        name="category"
        label="Category"
        options={CATEGORY_OPTIONS}
        required
      />
      <FormCheckbox<CreatePostFormValues> name="featured" label="Featured" />
    </Stack>
  );
}
