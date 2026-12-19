"use client";

type FakeButtonProps = {
  label: string;
  onClick: () => void;
  disabled?: boolean;
};

export default function FakeButton({
  label,
  onClick,
  disabled,
}: FakeButtonProps) {
  return (
    <button type="button" onClick={onClick} disabled={disabled}>
      {label}
    </button>
  );
}
