interface TimeProps {
  dateTime: string;
}

export function Time({ dateTime }: TimeProps) {
  return <time dateTime={dateTime}>{dateTime}</time>;
}
