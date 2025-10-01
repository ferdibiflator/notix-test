export default function waitRandomMs (min: number, max: number): Promise<undefined> {
  const delta = max - min;
  const waitMs = min + (delta * Math.random());

  return new Promise((resolve) => {
    setTimeout(resolve, waitMs);
  });
};
