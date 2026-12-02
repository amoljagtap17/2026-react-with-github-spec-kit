export const CATEGORY_VALUES = ["technology", "design", "lifestyle"] as const;

export type CategoryValue = (typeof CATEGORY_VALUES)[number];

export const CATEGORY_OPTIONS: ReadonlyArray<{
  value: CategoryValue;
  label: string;
}> = [
  { value: "technology", label: "Technology" },
  { value: "design", label: "Design" },
  { value: "lifestyle", label: "Lifestyle" },
];

// Stored categories are read tolerantly, so unknown values fall back to the raw text.
export function getCategoryLabel(value: string): string {
  return (
    CATEGORY_OPTIONS.find((option) => option.value === value)?.label ?? value
  );
}
