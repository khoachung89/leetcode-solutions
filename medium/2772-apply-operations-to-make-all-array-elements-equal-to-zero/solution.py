from typing import List


class Solution:
    def checkArray(self, nums: List[int], k: int) -> bool:
        n = len(nums)
        diff = [0] * (n + 1)  # where active subtractions stop
        active = 0  # total subtracted from the current index so far
        for i in range(n):
            active += diff[i]
            need = nums[i] - active
            if need < 0:
                return False
            if need > 0:
                if i + k > n:
                    return False
                active += need  # start `need` windows at i
                diff[i + k] -= need
        return True
