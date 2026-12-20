from typing import List


class Solution:
    def checkSubarraySum(self, nums: List[int], k: int) -> bool:
        # Earliest prefix length for each remainder; the empty prefix has remainder 0.
        first = {0: 0}
        rem = 0
        for i, x in enumerate(nums, 1):
            rem = (rem + x) % k
            if rem in first:
                if i - first[rem] >= 2:  # subarray nums[first[rem]:i] has length >= 2
                    return True
            else:
                first[rem] = i
        return False
