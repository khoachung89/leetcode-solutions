from typing import List


class Solution:
    def minOperations(self, nums: List[int], locked: List[int], k: int) -> int:
        n = len(nums)
        # A locked index may stay locked only if it already holds its value and nothing has to
        # cross it: the prefix up to it is exactly 1..i+1 (its maximum is i+1).
        need = 0
        prefix_max = 0
        for i in range(n):
            prefix_max = max(prefix_max, nums[i])
            if locked[i] and not (nums[i] == i + 1 and prefix_max == i + 1):
                need += 1
        if need > k:
            return -1
        # Adjacent swaps needed = number of inversions (Fenwick tree, scanning right to left).
        tree = [0] * (n + 1)
        inversions = 0
        for i in range(n - 1, -1, -1):
            v = nums[i] - 1
            while v > 0:
                inversions += tree[v]
                v -= v & -v
            v = nums[i]
            while v <= n:
                tree[v] += 1
                v += v & -v
        return inversions + need
