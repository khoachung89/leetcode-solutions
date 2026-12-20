class Solution:
    def countArrangement(self, n: int) -> int:
        # dp[mask] = ways to fill positions 1..popcount(mask) using exactly the numbers in mask.
        full = 1 << n
        dp = [0] * full
        dp[0] = 1
        for mask in range(full):
            if dp[mask] == 0:
                continue
            pos = bin(mask).count("1") + 1  # next position to fill
            for k in range(1, n + 1):
                bit = 1 << (k - 1)
                if not mask & bit and (k % pos == 0 or pos % k == 0):
                    dp[mask | bit] += dp[mask]
        return dp[full - 1]
