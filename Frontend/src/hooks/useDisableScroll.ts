import { useEffect } from "react";

export function useDisableScroll(active: boolean) {
  useEffect(() => {
    if (!active) {
      document.body.style.overflow = "";
      return;
    }

    const originalStyle = window.getComputedStyle(document.body).overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalStyle;
    };
  }, [active]);
}
