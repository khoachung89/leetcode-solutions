from typing import List


class Solution:
    def isCovered(self, ranges: List[List[int]], left: int, right: int) -> bool:
        diff = [0] * 52  # values are in 1..50
        for start, end in ranges:
            diff[start] += 1
            diff[end + 1] -= 1
        cover = 0
        for x in range(1, right + 1):
            cover += diff[x]
            if x >= left and cover == 0:
                return False
        return True
