import type { FieldValues } from "react-hook-form";
import FormTextField from "./FormTextField";
import type { FormTextFieldProps } from "./FormTextField";

type FormTextAreaProps<TValues extends FieldValues> =
  FormTextFieldProps<TValues> & { rows?: number };

export default function FormTextArea<TValues extends FieldValues>({
  rows = 6,
  ...props
}: FormTextAreaProps<TValues>) {
  return <FormTextField<TValues> {...props} multiline minRows={rows} />;
}
