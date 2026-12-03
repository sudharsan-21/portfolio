import { useEffect, useState } from 'react';

/**
 * Verifies whether static files in the public directory exist and are not HTML fallbacks.
 */
export function useAssetAvailability(paths) {
  const [availability, setAvailability] = useState({});
  const serializedPaths = JSON.stringify(paths);

  useEffect(() => {
    let isCancelled = false;
    const uniquePaths = [...new Set(JSON.parse(serializedPaths))].filter(Boolean);

    async function checkAll() {
      const results = await Promise.all(
        uniquePaths.map(async (path) => {
          try {
            const response = await fetch(path, { method: 'HEAD', cache: 'no-store' });
            const contentType = response.headers.get('content-type') || '';
            const isValid = response.ok && !contentType.includes('text/html');
            return [path, isValid];
          } catch {
            return [path, false];
          }
        })
      );

      if (!isCancelled) {
        setAvailability(Object.fromEntries(results));
      }
    }

    if (uniquePaths.length > 0) {
      checkAll();
    }

    return () => {
      isCancelled = true;
    };
  }, [serializedPaths]);

  return availability;
}
