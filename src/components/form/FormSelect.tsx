import MenuItem from "@mui/material/MenuItem";
import type { FieldValues } from "react-hook-form";
import FormTextField from "./FormTextField";
import type { FormTextFieldProps } from "./FormTextField";

export type SelectOption = { value: string; label: string };

type FormSelectProps<TValues extends FieldValues> = Omit<
  FormTextFieldProps<TValues>,
  "select" | "children" | "multiline"
> & { options: ReadonlyArray<SelectOption> };

export default function FormSelect<TValues extends FieldValues>({
  options,
  ...props
}: FormSelectProps<TValues>) {
  return (
    <FormTextField<TValues> {...props} select>
      {options.map((option) => (
        <MenuItem key={option.value} value={option.value}>
          {option.label}
        </MenuItem>
      ))}
    </FormTextField>
  );
}
