from typing import List


class Solution:
    def getSum(self, nums: List[int]) -> int:
        # Values are positive, so around each center the longest palindrome has the largest sum.
        # Manacher on the array with a separator (-1, never a value) between elements.
        t = [-1]
        for v in nums:
            t.append(v)
            t.append(-1)
        m = len(t)
        radius = [0] * m
        center = right = 0
        for i in range(m):
            if i < right:
                radius[i] = min(right - i, radius[2 * center - i])
            while i - radius[i] - 1 >= 0 and i + radius[i] + 1 < m and t[i - radius[i] - 1] == t[i + radius[i] + 1]:
                radius[i] += 1
            if i + radius[i] > right:
                center, right = i, i + radius[i]

        prefix = [0]
        for v in nums:
            prefix.append(prefix[-1] + v)
        best = 0
        for i in range(m):
            # t[i - r .. i + r] covers original elements (i - r) // 2 .. (i + r) // 2 - 1.
            lo, hi = (i - radius[i]) // 2, (i + radius[i]) // 2
            best = max(best, prefix[hi] - prefix[lo])
        return best
