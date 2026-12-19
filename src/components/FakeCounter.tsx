"use client";

import { useState } from "react";

export default function FakeCounter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <output aria-label="Count">{count}</output>
      <button type="button" onClick={() => setCount((value) => value - 1)}>
        Decrease
      </button>
      <button type="button" onClick={() => setCount((value) => value + 1)}>
        Increase
      </button>
    </div>
  );
}
