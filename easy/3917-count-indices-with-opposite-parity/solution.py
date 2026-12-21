from typing import List


class Solution:
    def countOppositeParity(self, nums: List[int]) -> List[int]:
        answer = [0] * len(nums)
        seen = [0, 0]  # how many even / odd values lie to the right
        for i in range(len(nums) - 1, -1, -1):
            p = nums[i] % 2
            answer[i] = seen[1 - p]
            seen[p] += 1
        return answer
