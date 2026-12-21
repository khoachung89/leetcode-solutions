from typing import List


class Solution:
    def maxAlternatingSum(self, nums: List[int], k: int) -> int:
        n = len(nums)
        top = max(nums)
        # Fenwick trees for prefix maximum, indexed by value:
        # low_tree at value v holds the best "down" sum ending with value v,
        # high_tree at index top + 1 - v holds the best "up" sum ending with value v.
        low_tree = [0] * (top + 1)
        high_tree = [0] * (top + 1)

        def update(tree, i, val):
            while i <= top:
                if tree[i] < val:
                    tree[i] = val
                i += i & -i

        def query(tree, i):
            best = 0
            while i > 0:
                if tree[i] > best:
                    best = tree[i]
                i -= i & -i
            return best

        up = [0] * n    # best sum ending at i, last step rising (or a single element)
        down = [0] * n  # best sum ending at i, last step falling (or a single element)
        best = 0
        for i in range(n):
            j = i - k  # index j becomes usable as a predecessor once i - j >= k
            if j >= 0:
                update(low_tree, nums[j], down[j])
                update(high_tree, top + 1 - nums[j], up[j])
            v = nums[i]
            up[i] = v + query(low_tree, v - 1)            # predecessor value < v
            down[i] = v + query(high_tree, top - v)       # predecessor value > v
            best = max(best, up[i], down[i])
        return best
