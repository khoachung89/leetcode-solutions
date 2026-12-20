export function sumOfMultiples(n: number): number {
  // k + 2k + ... + mk with m = floor(n / k)
  const multiples = (k: number): number => {
    const m = Math.floor(n / k);
    return (k * m * (m + 1)) / 2;
  };
  // Inclusion-exclusion over the divisors 3, 5 and 7.
  return (
    multiples(3) + multiples(5) + multiples(7) - multiples(15) - multiples(21) - multiples(35) + multiples(105)
  );
}
