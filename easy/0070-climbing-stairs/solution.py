class Solution:
    def climbStairs(self, n: int) -> int:
        # prev = ways to reach step i - 2, cur = ways to reach step i - 1.
        prev, cur = 1, 1  # step 0 and step 1
        for _ in range(n - 1):
            prev, cur = cur, prev + cur
        return cur
