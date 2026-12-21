from typing import List


class Solution:
    def minLength(self, nums: List[int], k: int) -> int:
        count = {}  # value -> occurrences inside the window
        distinct_sum = 0
        best = len(nums) + 1
        left = 0
        for right, x in enumerate(nums):
            count[x] = count.get(x, 0) + 1
            if count[x] == 1:
                distinct_sum += x
            # shrink while the window still reaches k
            while distinct_sum >= k:
                best = min(best, right - left + 1)
                y = nums[left]
                count[y] -= 1
                if count[y] == 0:
                    distinct_sum -= y
                left += 1
        return best if best <= len(nums) else -1
