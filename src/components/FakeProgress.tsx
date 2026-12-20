type FakeProgressProps = {
  label: string;
  value: number;
  max?: number;
};

export default function FakeProgress({
  label,
  value,
  max = 100,
}: FakeProgressProps) {
  return <progress aria-label={label} value={value} max={max} />;
}
