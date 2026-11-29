"use client";

export function Switch({
  checked,
  onCheckedChange,
  disabled,
  id,
  "aria-label": ariaLabel,
}: {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  id?: string;
  "aria-label"?: string;
}) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={() => onCheckedChange?.(!checked)}
      className="relative h-6 w-11 shrink-0 border-2 border-[#003399] disabled:opacity-60"
      style={{ background: checked ? "#003399" : "#fff" }}
    >
      <span
        className="absolute top-0.5 h-4 w-4"
        style={{ left: checked ? "22px" : "2px", background: checked ? "#fbcc9b" : "#003399" }}
      />
    </button>
  );
}
