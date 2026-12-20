from typing import List


class Solution:
    def countSmaller(self, nums: List[int]) -> List[int]:
        # Compress values to ranks 1..m so a Fenwick tree can count them.
        rank = {v: i + 1 for i, v in enumerate(sorted(set(nums)))}
        m = len(rank)
        tree = [0] * (m + 1)  # tree counts the values already seen (to the right)

        def add(i: int) -> None:
            while i <= m:
                tree[i] += 1
                i += i & -i

        def count_upto(i: int) -> int:
            total = 0
            while i > 0:
                total += tree[i]
                i -= i & -i
            return total

        result = [0] * len(nums)
        for i in range(len(nums) - 1, -1, -1):  # walk from the right
            r = rank[nums[i]]
            result[i] = count_upto(r - 1)  # strictly smaller values seen so far
            add(r)
        return result
