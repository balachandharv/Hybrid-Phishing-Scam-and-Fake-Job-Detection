import { useEffect } from 'react';

/**
 * Sets the browser document title consistently across routes.
 * @param {string} title
 */
export function useDocumentTitle(title) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title ? `${title} | FraudShield` : 'FraudShield';
    return () => {
      document.title = previousTitle;
    };
  }, [title]);
}
