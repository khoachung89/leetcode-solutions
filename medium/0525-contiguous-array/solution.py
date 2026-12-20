from typing import List


class Solution:
    def findMaxLength(self, nums: List[int]) -> int:
        # Count 1 as +1 and 0 as -1; a balanced piece has running-sum difference 0.
        # Sums range over [-n, n], so a list indexed by sum + n replaces a hash map.
        n = len(nums)
        first = [-1] * (2 * n + 1)  # earliest prefix length with each running sum
        first[n] = 0  # the empty prefix has sum 0
        bal = best = 0
        for i, x in enumerate(nums, 1):
            bal += 1 if x == 1 else -1
            if first[bal + n] >= 0:
                best = max(best, i - first[bal + n])
            else:
                first[bal + n] = i
        return best
