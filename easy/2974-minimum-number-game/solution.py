from typing import List


class Solution:
    def numberGame(self, nums: List[int]) -> List[int]:
        arr = sorted(nums)
        # each round removes the two smallest; the larger one is appended first
        for i in range(0, len(arr), 2):
            arr[i], arr[i + 1] = arr[i + 1], arr[i]
        return arr
