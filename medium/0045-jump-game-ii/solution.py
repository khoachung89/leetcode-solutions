from typing import List


class Solution:
    def jump(self, nums: List[int]) -> int:
        jumps = 0
        current_end = 0  # farthest index reachable with `jumps` jumps
        farthest = 0  # farthest index reachable with `jumps + 1` jumps
        for i in range(len(nums) - 1):  # no jump is needed from the last index
            farthest = max(farthest, i + nums[i])
            if i == current_end:  # this window is used up: take one more jump
                jumps += 1
                current_end = farthest
        return jumps
