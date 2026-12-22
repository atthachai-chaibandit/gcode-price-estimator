"use client";

import { FilterBar, FilterChip } from "@/src/style/quotes_style";

export type FilterOption<T extends string> = { value: T; label: string };

type Props<T extends string> = {
  options: FilterOption<T>[];
  value: T;
  onChange: (v: T) => void;
};

export default function StatusFilter<T extends string>({
  options,
  value,
  onChange,
}: Props<T>) {
  return (
    <FilterBar role="group" aria-label="filter">
      {options.map((o) => (
        <FilterChip
          key={o.value}
          type="button"
          active={o.value === value}
          aria-pressed={o.value === value}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </FilterChip>
      ))}
    </FilterBar>
  );
}
