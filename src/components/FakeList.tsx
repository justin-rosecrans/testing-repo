type FakeListProps = {
  items: readonly { id: string; label: string }[];
};

export default function FakeList({ items }: FakeListProps) {
  return (
    <ul>
      {items.map(({ id, label }) => (
        <li key={id}>{label}</li>
      ))}
    </ul>
  );
}
