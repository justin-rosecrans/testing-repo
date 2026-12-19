type FakeNoticeProps = {
  message: string;
};

export default function FakeNotice({ message }: FakeNoticeProps) {
  return <p role="alert">{message}</p>;
}
