import Checkbox from "@mui/material/Checkbox";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormHelperText from "@mui/material/FormHelperText";
import { useController } from "react-hook-form";
import type { FieldPath, FieldValues } from "react-hook-form";

type FormCheckboxProps<TValues extends FieldValues> = {
  name: FieldPath<TValues>;
  label: string;
  helperText?: string;
};

// Binds an MUI Checkbox to the surrounding FormProvider through useController.
export default function FormCheckbox<TValues extends FieldValues>({
  name,
  label,
  helperText,
}: FormCheckboxProps<TValues>) {
  const { field, fieldState } = useController<TValues>({ name });
  const message = fieldState.error?.message ?? helperText;

  return (
    <FormControl error={fieldState.invalid}>
      <FormControlLabel
        label={label}
        control={
          <Checkbox
            name={field.name}
            checked={Boolean(field.value)}
            onChange={(event) => field.onChange(event.target.checked)}
            onBlur={field.onBlur}
            slotProps={{ input: { ref: field.ref } }}
          />
        }
      />
      {message && <FormHelperText>{message}</FormHelperText>}
    </FormControl>
  );
}
