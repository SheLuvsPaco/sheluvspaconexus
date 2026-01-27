/**
 * Classname Utility (shim for clsx + tailwind-merge)
 *
 * Simple utility for merging Tailwind CSS classes
 * without external dependencies.
 */

/**
 * Merge class names with Tailwind CSS conflict resolution
 */
export function cn(...classes: unknown[]): string {
  const uniqueClasses = new Set<string>();

  for (const cls of classes) {
    if (cls && typeof cls === 'string' && cls.trim()) {
      // Split by whitespace and add to set for deduplication
      cls.trim().split(/\s+/).forEach((c) => {
        if (c) uniqueClasses.add(c);
      });
    }
  }

  return Array.from(uniqueClasses).join(' ');
}