class Solution:
    def countBalancedPermutations(self, num: str) -> int:
        MOD = 10**9 + 7
        n = len(num)
        cnt = [0] * 10
        for ch in num:
            cnt[ord(ch) - 48] += 1
        total = sum(d * cnt[d] for d in range(10))
        if total % 2:
            return 0
        half = total // 2
        even = (n + 1) // 2  # positions 0, 2, 4, ...
        odd = n - even

        fact = [1] * (n + 1)
        for i in range(1, n + 1):
            fact[i] = fact[i - 1] * i % MOD
        inv = [1] * (n + 1)
        inv[n] = pow(fact[n], MOD - 2, MOD)
        for i in range(n, 0, -1):
            inv[i - 1] = inv[i] * i % MOD

        # dp[j][s]: j digits placed on even positions so far with sum s,
        # weighted by 1 / (a! * (c - a)!) for every digit already split
        dp = [[0] * (half + 1) for _ in range(even + 1)]
        dp[0][0] = 1
        for d in range(10):
            c = cnt[d]
            if c == 0:
                continue
            nxt = [[0] * (half + 1) for _ in range(even + 1)]
            for j in range(even + 1):
                for s in range(half + 1):
                    v = dp[j][s]
                    if not v:
                        continue
                    for a in range(c + 1):  # a copies of d on even positions, c - a on odd ones
                        nj, ns = j + a, s + a * d
                        if nj > even or ns > half:
                            break
                        nxt[nj][ns] = (nxt[nj][ns] + v * inv[a] % MOD * inv[c - a]) % MOD
            dp = nxt
        return dp[even][half] * fact[even] % MOD * fact[odd] % MOD
