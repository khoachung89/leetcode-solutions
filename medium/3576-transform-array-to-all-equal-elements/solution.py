from typing import List


class Solution:
    def canMakeEqual(self, nums: List[int], k: int) -> bool:
        n = len(nums)
        for target in (1, -1):
            arr = nums[:]
            ops = 0
            for i in range(n - 1):
                if arr[i] != target:
                    # the only way left to fix position i is to flip the pair (i, i+1)
                    arr[i] = -arr[i]
                    arr[i + 1] = -arr[i + 1]
                    ops += 1
            if arr[-1] == target and ops <= k:
                return True
        return False
