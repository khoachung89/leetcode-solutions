class Solution:
    def largestPrime(self, n: int) -> int:
        if n < 2:
            return 0
        is_prime = bytearray([1]) * (n + 1)
        is_prime[0] = is_prime[1] = 0
        p = 2
        while p * p <= n:
            if is_prime[p]:
                is_prime[p * p :: p] = bytearray(len(range(p * p, n + 1, p)))
            p += 1
        best = 0
        total = 0
        for q in range(2, n + 1):
            if not is_prime[q]:
                continue
            total += q  # 2 + 3 + ... + q
            if total > n:
                break
            if is_prime[total]:
                best = total
        return best
