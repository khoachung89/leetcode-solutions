from typing import List


class Solution:
    def sortColors(self, nums: List[int]) -> None:
        # nums[:low] are 0s, nums[low:mid] are 1s, nums[high+1:] are 2s, nums[mid:high+1] unknown
        low, mid, high = 0, 0, len(nums) - 1
        while mid <= high:
            if nums[mid] == 0:
                nums[low], nums[mid] = nums[mid], nums[low]
                low += 1
                mid += 1
            elif nums[mid] == 1:
                mid += 1
            else:
                nums[mid], nums[high] = nums[high], nums[mid]
                high -= 1  # the swapped-in value is unknown, so mid stays
