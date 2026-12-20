from typing import List


class Solution:
    def maximumSubarraySum(self, nums: List[int], k: int) -> int:
        count = {}  # value -> occurrences inside the window
        window = best = 0
        for i, x in enumerate(nums):
            count[x] = count.get(x, 0) + 1
            window += x
            if i >= k:  # drop the element that just left the window
                y = nums[i - k]
                window -= y
                count[y] -= 1
                if count[y] == 0:
                    del count[y]
            if i >= k - 1 and len(count) == k:  # k distinct values in a window of size k
                best = max(best, window)
        return best
