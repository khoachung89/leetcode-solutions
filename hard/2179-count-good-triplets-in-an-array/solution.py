from typing import List


class Solution:
    def goodTriplets(self, nums1: List[int], nums2: List[int]) -> int:
        n = len(nums1)
        pos2 = [0] * n
        for i, v in enumerate(nums2):
            pos2[v] = i
        tree = [0] * (n + 1)  # Fenwick tree over positions in nums2

        def add(i: int) -> None:
            i += 1
            while i <= n:
                tree[i] += 1
                i += i & -i

        def prefix(i: int) -> int:  # how many added positions are < i
            s = 0
            while i > 0:
                s += tree[i]
                i -= i & -i
            return s

        total = 0
        for j, v in enumerate(nums1):
            p = pos2[v]
            left = prefix(p)  # earlier in both arrays
            right = (n - 1 - p) - (j - left)  # later in both arrays
            total += left * right
            add(p)
        return total
