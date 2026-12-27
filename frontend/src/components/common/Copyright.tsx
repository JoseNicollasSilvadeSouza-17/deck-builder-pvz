import { Time } from "./Time";

interface CopyrightProps {
  dateTime: string;
  author: string;
}

export function Copyright({ dateTime, author }: CopyrightProps) {
  return (
    <small>
      Copyright &copy; <Time dateTime={dateTime} /> {author} - Todos os direitos
      reservados.
    </small>
  );
}
