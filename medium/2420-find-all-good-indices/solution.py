from typing import List


class Solution:
    def goodIndices(self, nums: List[int], k: int) -> List[int]:
        n = len(nums)
        # dec[i]: length of the non-increasing run that ends at i
        dec = [1] * n
        for i in range(1, n):
            if nums[i] <= nums[i - 1]:
                dec[i] = dec[i - 1] + 1
        # inc[i]: length of the non-decreasing run that starts at i
        inc = [1] * n
        for i in range(n - 2, -1, -1):
            if nums[i] <= nums[i + 1]:
                inc[i] = inc[i + 1] + 1
        return [i for i in range(k, n - k) if dec[i - 1] >= k and inc[i + 1] >= k]
