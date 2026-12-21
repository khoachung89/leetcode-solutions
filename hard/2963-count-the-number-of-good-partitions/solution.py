from typing import List

MOD = 10**9 + 7


class Solution:
    def numberOfGoodPartitions(self, nums: List[int]) -> int:
        last = {x: i for i, x in enumerate(nums)}  # last index of each value
        blocks = 0
        reach = 0  # furthest last index seen in the current block
        for i, x in enumerate(nums):
            reach = max(reach, last[x])
            if i == reach:  # the block closes here
                blocks += 1
        # each of the blocks - 1 gaps is either a cut or not
        return pow(2, blocks - 1, MOD)
