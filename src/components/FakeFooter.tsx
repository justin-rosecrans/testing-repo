type FakeFooterProps = {
  text: string;
};

export default function FakeFooter({ text }: FakeFooterProps) {
  return <footer>{text}</footer>;
}
