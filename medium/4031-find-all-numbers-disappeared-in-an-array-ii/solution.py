from typing import List


class Solution:
    def findDisappearedNumbers(self, nums: List[int], lower: int, upper: int) -> List[List[int]]:
        present = [False] * (upper + 2)
        for x in nums:
            if x <= upper:
                present[x] = True
        result = []
        x = lower
        while x <= upper:
            if present[x]:
                x += 1
                continue
            begin = x
            while x <= upper and not present[x]:
                x += 1
            result.append([begin, x - 1])
        return result
