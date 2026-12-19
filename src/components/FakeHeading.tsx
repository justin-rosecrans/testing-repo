type FakeHeadingProps = {
  text: string;
  level?: 1 | 2 | 3;
};

export default function FakeHeading({ text, level = 2 }: FakeHeadingProps) {
  const Heading = `h${level}` as const;

  return <Heading>{text}</Heading>;
}
