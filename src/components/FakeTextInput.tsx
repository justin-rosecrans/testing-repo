"use client";

type FakeTextInputProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
};

export default function FakeTextInput({
  label,
  value,
  onChange,
  disabled = false,
}: FakeTextInputProps) {
  return (
    <label>
      {label}
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.currentTarget.value)}
        disabled={disabled}
      />
    </label>
  );
}
