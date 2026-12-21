from typing import List


class Solution:
    def findMirrorException(self, nums: List[int]) -> int:
        present = set(nums)
        for x in present:
            if int(str(x)[::-1]) not in present:
                return x
        return -1
