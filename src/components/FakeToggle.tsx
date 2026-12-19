"use client";

import { useState } from "react";

type FakeToggleProps = {
  label: string;
};

export default function FakeToggle({ label }: FakeToggleProps) {
  const [pressed, setPressed] = useState(false);

  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={() => setPressed((value) => !value)}
    >
      {label}
    </button>
  );
}
