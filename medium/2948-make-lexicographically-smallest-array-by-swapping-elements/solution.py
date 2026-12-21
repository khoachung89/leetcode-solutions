from typing import List


class Solution:
    def lexicographicallySmallestArray(self, nums: List[int], limit: int) -> List[int]:
        n = len(nums)
        order = sorted(range(n), key=lambda i: nums[i])  # indices by value
        res = [0] * n
        start = 0
        while start < n:
            end = start + 1
            # Extend the group while neighbouring values (in sorted order) differ by at most limit.
            while end < n and nums[order[end]] - nums[order[end - 1]] <= limit:
                end += 1
            positions = sorted(order[start:end])
            for pos, idx in zip(positions, order[start:end]):
                res[pos] = nums[idx]
            start = end
        return res
