import { useCallback, useEffect, useRef, useState } from "react";

const CLOSE_MS = 350;

interface GracefulClose {
  open: boolean;
  closing: boolean;
  requestOpen: () => void;
  requestClose: () => void;
}

/**
 * Open/close state with a closing animation window. Collapses the duplicated
 * setTimeout logic from every window component and always clears on unmount.
 */
export function useGracefulClose(initiallyOpen = false): GracefulClose {
  const [open, setOpen] = useState(initiallyOpen);
  const [closing, setClosing] = useState(false);
  const timeout = useRef(0);

  const requestOpen = useCallback(() => {
    window.clearTimeout(timeout.current);
    setClosing(false);
    setOpen(true);
  }, []);

  const requestClose = useCallback(() => {
    setClosing(true);
    window.clearTimeout(timeout.current);
    timeout.current = window.setTimeout(() => {
      setOpen(false);
      setClosing(false);
    }, CLOSE_MS);
  }, []);

  useEffect(() => () => window.clearTimeout(timeout.current), []);

  return { open, closing, requestOpen, requestClose };
}
