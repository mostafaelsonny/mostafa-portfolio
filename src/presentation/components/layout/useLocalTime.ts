import { useEffect, useState } from 'react';

function formatTime(timezone: string): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  }
}

export function useLocalTime(timezone: string): string {
  const [time, setTime] = useState<string>(() => formatTime(timezone));

  useEffect(() => {
    setTime(formatTime(timezone));
    const intervalId = window.setInterval(() => {
      setTime(formatTime(timezone));
    }, 30_000);

    return () => window.clearInterval(intervalId);
  }, [timezone]);

  return time;
}
