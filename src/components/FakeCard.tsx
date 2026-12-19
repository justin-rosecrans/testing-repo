import type { ReactNode } from "react";

type FakeCardProps = {
  title: string;
  children: ReactNode;
};

export default function FakeCard({ title, children }: FakeCardProps) {
  return (
    <article>
      <h2>{title}</h2>
      {children}
    </article>
  );
}
