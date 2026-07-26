import { useEffect, useState } from 'react';

export function useResendCooldown(duration = 30) {
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => {
      setCooldown(current => (current <= 1 ? 0 : current - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  return {
    cooldown,
    start: () => setCooldown(duration),
    reset: () => setCooldown(0),
  };
}
