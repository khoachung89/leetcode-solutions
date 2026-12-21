from typing import List


class Solution:
    def countSubarrays(self, nums: List[int], k: int) -> int:
        mx = max(nums)
        count = 0  # occurrences of mx inside nums[left..right]
        left = 0
        total = 0
        for right, x in enumerate(nums):
            if x == mx:
                count += 1
            # shrink until the window holds fewer than k copies of mx
            while count >= k:
                if nums[left] == mx:
                    count -= 1
                left += 1
            # every start in [0, left) gives a valid subarray ending at right
            total += left
        return total
