class Solution:
    def kInversePairs(self, n: int, k: int) -> int:
        MOD = 10**9 + 7
        # prev[j]: permutations of i - 1 numbers with exactly j inverse pairs.
        prev = [1] + [0] * k
        for i in range(2, n + 1):
            cur = [0] * (k + 1)
            for j in range(k + 1):
                # The new largest number adds 0..i-1 pairs:
                # cur[j] = prev[j] + prev[j-1] + ... + prev[j-i+1] = cur[j-1] + prev[j] - prev[j-i].
                val = prev[j] + (cur[j - 1] if j > 0 else 0)
                if j >= i:
                    val -= prev[j - i]
                cur[j] = val % MOD
            prev = cur
        return prev[k]
