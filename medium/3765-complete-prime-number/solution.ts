function isPrime(x: number): boolean {
  if (x < 2) return false;
  if (x % 2 === 0) return x === 2;
  for (let i = 3; i * i <= x; i += 2) if (x % i === 0) return false;
  return true;
}

export function completePrime(num: number): boolean {
  const s = String(num);
  for (let k = 1; k <= s.length; k++) {
    if (!isPrime(Number(s.slice(0, k))) || !isPrime(Number(s.slice(s.length - k)))) return false;
  }
  return true;
}
