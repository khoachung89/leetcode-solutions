class Solution:
    def sumOfPrimesInRange(self, n: int) -> int:
        r = int(str(n)[::-1])
        lo, hi = min(n, r), max(n, r)
        is_prime = [True] * (hi + 1)
        is_prime[0] = False
        if hi >= 1:
            is_prime[1] = False
        p = 2
        while p * p <= hi:
            if is_prime[p]:
                for q in range(p * p, hi + 1, p):
                    is_prime[q] = False
            p += 1
        return sum(v for v in range(lo, hi + 1) if is_prime[v])
