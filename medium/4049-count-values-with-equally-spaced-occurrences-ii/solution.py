from typing import List


class Solution:
    def countSpecialIntegers(self, nums: List[int]) -> int:
        # value -> [last index, common gap (0 = not known yet, -1 = broken), occurrences]
        info = {}
        for i, x in enumerate(nums):
            s = info.get(x)
            if s is None:
                info[x] = [i, 0, 1]
                continue
            gap = i - s[0]
            if s[1] == 0:
                s[1] = gap
            elif s[1] != gap:
                s[1] = -1
            s[0] = i
            s[2] += 1
        return sum(1 for _, g, c in info.values() if c >= 3 and g > 0)
