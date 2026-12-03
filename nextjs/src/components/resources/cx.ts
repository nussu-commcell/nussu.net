/** Join class names, resolving Framer layer ids (framer-abc, hidden-xyz) through a CSS module; plain names (p-<preset>) pass through. */
export const cx = (styles: Record<string, string>, names: string) =>
  names
    .split(" ")
    .map((n) => styles[n] ?? n)
    .join(" ");
