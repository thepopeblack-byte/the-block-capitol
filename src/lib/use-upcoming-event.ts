import { useEffect, useState } from "react";
import { beyondNysc } from "../data/site";

const end = Date.parse(beyondNysc.endsAt);

export function useUpcomingEvent() {
  const [upcoming, setUpcoming] = useState(() => Date.now() < end);

  useEffect(() => {
    if (!upcoming) return;
    let timer: number;
    function checkTime() {
      const remaining = end - Date.now();
      if (remaining <= 0) setUpcoming(false);
      else timer = window.setTimeout(checkTime, Math.min(remaining, 2_147_483_647));
    }
    checkTime();
    return () => window.clearTimeout(timer);
  }, [upcoming]);

  return upcoming;
}
