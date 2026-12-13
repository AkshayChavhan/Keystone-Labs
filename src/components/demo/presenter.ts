'use client';

import { useCallback, useSyncExternalStore } from 'react';

// Presenter notes are the "what to say" lines for the person running the demo. They are off by
// default, so a customer looking at the screen sees only the customer-facing page. The choice is
// remembered on this device and shared by every notes block on the page.
const KEY = 'demo-presenter-notes';
const EVENT = 'demo:presenter-notes';

// Used when storage is blocked (private mode), so the switch still works for this visit.
let memory = false;

function read(): boolean {
  try {
    const stored = localStorage.getItem(KEY);
    return stored === null ? memory : stored === '1';
  } catch {
    return memory;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
}

export function usePresenterNotes() {
  const on = useSyncExternalStore(subscribe, read, () => false);
  const set = useCallback((next: boolean) => {
    memory = next;
    try {
      localStorage.setItem(KEY, next ? '1' : '0');
    } catch {
      // Storage can be blocked; `memory` carries the choice for this visit.
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);
  return [on, set] as const;
}
