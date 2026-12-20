from typing import List


class Solution:
    def numberOfPairs(self, nums1: List[int], nums2: List[int], diff: int) -> int:
        # With d[i] = nums1[i] - nums2[i] the condition becomes d[i] <= d[j] + diff for i < j.
        # Count earlier d values with a Fenwick tree over the value range.
        LIMIT = 20000  # |d| <= 2 * 10^4
        size = 2 * LIMIT + 1
        tree = [0] * (size + 1)
        pairs = 0
        for a, b in zip(nums1, nums2):
            d = a - b
            # how many earlier values are <= d + diff
            q = min(d + diff, LIMIT)
            if q >= -LIMIT:
                i = q + LIMIT + 1
                while i > 0:
                    pairs += tree[i]
                    i -= i & -i
            i = d + LIMIT + 1
            while i <= size:
                tree[i] += 1
                i += i & -i
        return pairs
