class Solution:
    def minOperations(self, s1: str, s2: str, x: int) -> int:
        pos = [i for i in range(len(s1)) if s1[i] != s2[i]]
        m = len(pos)
        if m % 2 == 1:
            return -1  # every operation flips two bits, so the mismatch count stays even
        # costs are doubled so that "half of x" per mismatch stays an integer
        prev2, prev1 = 0, x  # dp[i-2], dp[i-1]; dp[0] = 0, dp[1] = x
        if m == 0:
            return 0
        for i in range(2, m + 1):
            cur = min(prev1 + x, prev2 + 2 * (pos[i - 1] - pos[i - 2]))
            prev2, prev1 = prev1, cur
        return prev1 // 2
