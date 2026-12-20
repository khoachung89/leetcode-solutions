class Solution:
    def idealArrays(self, n: int, maxValue: int) -> int:
        MOD = 10**9 + 7
        MAX_E = 14  # 2^14 > 10^4, so no prime exponent is larger
        size = n + MAX_E
        fact = [1] * size
        for i in range(1, size):
            fact[i] = fact[i - 1] * i % MOD
        inv = [1] * size
        inv[size - 1] = pow(fact[size - 1], MOD - 2, MOD)
        for i in range(size - 1, 0, -1):
            inv[i - 1] = inv[i] * i % MOD

        # ways[e]: spread e copies of one prime over n-1 gaps = C(n-1+e, e)
        ways = [fact[n - 1 + e] * inv[e] % MOD * inv[n - 1] % MOD for e in range(MAX_E)]

        # smallest prime factor sieve
        spf = list(range(maxValue + 1))
        p = 2
        while p * p <= maxValue:
            if spf[p] == p:
                for m in range(p * p, maxValue + 1, p):
                    if spf[m] == m:
                        spf[m] = p
            p += 1

        total = 0
        for v in range(1, maxValue + 1):
            res = 1
            x = v
            while x > 1:
                q = spf[x]
                e = 0
                while x % q == 0:
                    x //= q
                    e += 1
                res = res * ways[e] % MOD
            total = (total + res) % MOD
        return total
