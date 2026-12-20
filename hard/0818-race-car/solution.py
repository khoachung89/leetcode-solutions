class Solution:
    def racecar(self, target: int) -> int:
        # dp[t] = fewest instructions to reach position t from 0 with speed +1.
        dp = [0] * (target + 1)
        for t in range(1, target + 1):
            n = t.bit_length()  # n A's reach 2^n - 1, the first stop at or past t
            if (1 << n) - 1 == t:
                dp[t] = n
                continue
            # Overshoot to 2^n - 1, reverse, then cover the gap backwards.
            best = n + 1 + dp[(1 << n) - 1 - t]
            # Stop short at 2^(n-1) - 1, reverse, back up m A's, reverse again.
            for m in range(n - 1):
                rest = t - (1 << (n - 1)) + (1 << m)
                best = min(best, (n - 1) + 1 + m + 1 + dp[rest])
            dp[t] = best
        return dp[target]
