from typing import List


class Solution:
    def maxSum(self, nums: List[int], m: int, k: int) -> int:
        count = {}  # value -> occurrences inside the window
        window = 0
        best = 0
        for i, x in enumerate(nums):
            count[x] = count.get(x, 0) + 1
            window += x
            if i >= k:
                y = nums[i - k]
                count[y] -= 1
                if count[y] == 0:
                    del count[y]
                window -= y
            if i >= k - 1 and len(count) >= m:
                best = max(best, window)
        return best
