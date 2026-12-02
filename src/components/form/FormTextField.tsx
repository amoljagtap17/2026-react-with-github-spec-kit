import TextField from "@mui/material/TextField";
import type { TextFieldProps } from "@mui/material/TextField";
import { useController } from "react-hook-form";
import type { FieldPath, FieldValues } from "react-hook-form";

export type FormTextFieldProps<TValues extends FieldValues> = Omit<
  TextFieldProps,
  "name" | "value" | "defaultValue" | "onChange" | "onBlur" | "error"
> & { name: FieldPath<TValues> };

// Binds an MUI TextField to the surrounding FormProvider through useController.
export default function FormTextField<TValues extends FieldValues>({
  name,
  helperText,
  ...textFieldProps
}: FormTextFieldProps<TValues>) {
  const { field, fieldState } = useController<TValues>({ name });

  return (
    <TextField
      {...textFieldProps}
      name={field.name}
      value={field.value ?? ""}
      onChange={field.onChange}
      onBlur={field.onBlur}
      inputRef={field.ref}
      error={fieldState.invalid}
      helperText={fieldState.error?.message ?? helperText}
      fullWidth
    />
  );
}
