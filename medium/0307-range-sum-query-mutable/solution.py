from typing import List


class NumArray:
    """Fenwick tree (binary indexed tree) over the array, 1-based inside."""

    def __init__(self, nums: List[int]):
        self.n = len(nums)
        self.nums = nums[:]
        self.tree = [0] * (self.n + 1)
        for i, x in enumerate(nums):  # O(n) build: push each node into its parent
            j = i + 1
            self.tree[j] += x
            parent = j + (j & -j)
            if parent <= self.n:
                self.tree[parent] += self.tree[j]

    def _prefix(self, i: int) -> int:
        """Sum of the first i elements."""
        total = 0
        while i > 0:
            total += self.tree[i]
            i -= i & -i
        return total

    def update(self, index: int, val: int) -> None:
        delta = val - self.nums[index]
        self.nums[index] = val
        i = index + 1
        while i <= self.n:
            self.tree[i] += delta
            i += i & -i

    def sumRange(self, left: int, right: int) -> int:
        return self._prefix(right + 1) - self._prefix(left)
