import { useTypingEffect } from "../hooks/useTypingEffect";

export default function TypingText({ text = "", speed = 20 }: { text?: string; speed?: number }) {
  const displayed = useTypingEffect(text || "", speed);
  return <span>{displayed}</span>;
}