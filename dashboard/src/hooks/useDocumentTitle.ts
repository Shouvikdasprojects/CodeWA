import { useEffect } from 'react';

/**
 * Custom hook to set document title dynamically.
 * Automatically appends " | CodeWA" suffix.
 */
export function useDocumentTitle(title: string) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${title} | CodeWA`;

    return () => {
      document.title = previousTitle;
    };
  }, [title]);
}
