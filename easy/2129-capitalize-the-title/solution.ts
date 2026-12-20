export function capitalizeTitle(title: string): string {
  return title
    .split(" ")
    .map((w) => {
      w = w.toLowerCase();
      return w.length <= 2 ? w : w[0].toUpperCase() + w.slice(1);
    })
    .join(" ");
}
