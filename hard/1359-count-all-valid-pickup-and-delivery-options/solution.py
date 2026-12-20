class Solution:
    def countOrders(self, n: int) -> int:
        # Insert order i's pickup and delivery into a sequence of 2(i-1) events:
        # there are 2i-1 gaps, and C(2i, 2) = i(2i-1) ways with P before D.
        MOD = 10**9 + 7
        ans = 1
        for i in range(2, n + 1):
            ans = ans * i * (2 * i - 1) % MOD
        return ans
