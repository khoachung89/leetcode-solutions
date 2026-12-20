from typing import List


class Solution:
    def maximumUniqueSubarray(self, nums: List[int]) -> int:
        seen = set()
        left = 0
        window = 0
        best = 0
        for x in nums:
            # Shrink from the left until x is no longer inside the window.
            while x in seen:
                seen.remove(nums[left])
                window -= nums[left]
                left += 1
            seen.add(x)
            window += x
            best = max(best, window)
        return best
