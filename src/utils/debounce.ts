export default function debounce<T extends (...args: any[]) => void> (func: T, ms: number): (...args: any[]) => void { // eslint-disable-line @typescript-eslint/no-explicit-any
  let lastTimeout: number | null = null;

  return function debounced(...args) {
    const timeout = setTimeout(() => {
      if (timeout === lastTimeout) {
        func(...args);

        lastTimeout = null;
      }
    }, ms);

    lastTimeout = timeout;
  }
}
