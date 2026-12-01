import { useEffect, useState } from "react";

const MOBILE_QUERY = "(max-width: 1279px), (max-height: 599px)";

function matchesMobile(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia(MOBILE_QUERY).matches
  );
}

/** True on phones/tablets or short viewports — the iOS layout range. */
export function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState(matchesMobile);

  useEffect(() => {
    const list = window.matchMedia(MOBILE_QUERY);
    const onChange = () => setIsMobile(list.matches);
    onChange();
    list.addEventListener("change", onChange);
    return () => list.removeEventListener("change", onChange);
  }, []);

  return isMobile;
}
