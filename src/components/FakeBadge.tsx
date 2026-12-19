type FakeBadgeProps = {
  label: string;
};

export default function FakeBadge({ label }: FakeBadgeProps) {
  return <span>{label}</span>;
}
