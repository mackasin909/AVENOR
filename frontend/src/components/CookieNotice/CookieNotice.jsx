"use client";

import { useEffect, useState } from "react";
import styles from "./CookieNotice.module.scss";

const STORAGE_KEY = "avenor-cookie-notice";

export default function CookieNotice() {
  const [visible, setVisible] = useState(false);

  // Read localStorage only after mount to avoid a hydration mismatch.
  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  function dismiss() {
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {}
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      className={styles.notice}
      role="region"
      aria-label="Cookie notice"
    >
      <p className={styles.text}>
        AVENOR uses cookies and local storage only to keep you signed in and to
        remember your saved, compared and recently viewed cars. We do not use
        advertising or tracking cookies.
      </p>
      <button type="button" className={styles.button} onClick={dismiss}>
        Got it
      </button>
    </div>
  );
}
