from typing import List


class Solution:
    def runningSum(self, nums: List[int]) -> List[int]:
        ans = nums[:]
        for i in range(1, len(ans)):
            ans[i] += ans[i - 1]  # ans[i - 1] already holds the sum of everything before i
        return ans
