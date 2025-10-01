export default function debounce<T extends (...args: any[]) => void> (func: T, ms: number): (...args: any[]) => void {
  let lastTimeout: number | null = null;

  return function debounced() {
    const timeout = setTimeout(() => {
      if (timeout === lastTimeout) {
        func(...arguments);

        lastTimeout = null;
      }
    }, ms);

    lastTimeout = timeout;
  }
}
