from typing import List


class Solution:
    def minimumTime(self, nums1: List[int], nums2: List[int], x: int) -> int:
        n = len(nums1)
        pairs = sorted(zip(nums2, nums1))  # slow growers first
        # dp[j] = largest total removed by resetting j chosen items, at seconds 1..j.
        dp = [0] * (n + 1)
        for i, (b, a) in enumerate(pairs, 1):
            for j in range(i, 0, -1):
                # Among the chosen items, the j-th reset (at second j) goes to the fastest grower so far.
                dp[j] = max(dp[j], dp[j - 1] + a + b * j)
        s1, s2 = sum(nums1), sum(nums2)
        for t in range(n + 1):
            if s1 + s2 * t - dp[t] <= x:
                return t
        return -1
