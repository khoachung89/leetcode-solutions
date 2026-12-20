from typing import List


class Solution:
    def findDisappearedNumbers(self, nums: List[int]) -> List[int]:
        # Value v marks slot v - 1 by making it negative; the array itself is the "seen" set.
        for x in nums:
            i = abs(x) - 1
            if nums[i] > 0:
                nums[i] = -nums[i]
        # Slots still positive belong to values that never appeared.
        return [i + 1 for i, x in enumerate(nums) if x > 0]
