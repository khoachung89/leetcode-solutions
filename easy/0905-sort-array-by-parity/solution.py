from typing import List


class Solution:
    def sortArrayByParity(self, nums: List[int]) -> List[int]:
        # nums[:i] holds only even values; every even value found later is swapped to index i.
        i = 0
        for j, x in enumerate(nums):
            if x % 2 == 0:
                nums[i], nums[j] = nums[j], nums[i]
                i += 1
        return nums
