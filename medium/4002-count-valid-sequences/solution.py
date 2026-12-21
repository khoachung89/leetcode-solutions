class Solution:
    def countValidSequences(self, n: int, k: int) -> int:
        # All sequences of k positive parts summing to n: C(n-1, k-1) (stars and bars).
        # The product is odd only when every part is odd; write part = 2a + 1 with a >= 0,
        # then sum(a) = (n - k) / 2, giving C((n-k)/2 + k - 1, k - 1) when n - k is even.
        MOD = 10**9 + 7
        fact = [1] * (n + 1)
        for i in range(1, n + 1):
            fact[i] = fact[i - 1] * i % MOD
        inv = [1] * (n + 1)
        inv[n] = pow(fact[n], MOD - 2, MOD)
        for i in range(n, 0, -1):
            inv[i - 1] = inv[i] * i % MOD

        def comb(a: int, b: int) -> int:
            if b < 0 or b > a:
                return 0
            return fact[a] * inv[b] % MOD * inv[a - b] % MOD

        total = comb(n - 1, k - 1)
        odd = comb((n - k) // 2 + k - 1, k - 1) if (n - k) % 2 == 0 else 0
        return (total - odd) % MOD
