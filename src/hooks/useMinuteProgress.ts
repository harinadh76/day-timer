import { useEffect, useState } from 'react';

import { buildProgressSnapshot } from '../lib/dayProgress';

export function useMinuteProgress() {
  const [snapshot, setSnapshot] = useState(() => buildProgressSnapshot(new Date()));

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;

    const scheduleTick = () => {
      const now = new Date();
      const msUntilNextMinute =
        (60 - now.getSeconds()) * 1000 - now.getMilliseconds();

      timeoutId = setTimeout(() => {
        setSnapshot(buildProgressSnapshot(new Date()));
        scheduleTick();
      }, Math.max(250, msUntilNextMinute));
    };

    scheduleTick();

    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  return snapshot;
}
