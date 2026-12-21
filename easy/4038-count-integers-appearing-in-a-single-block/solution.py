from typing import List


class Solution:
    def countSpecialIntegers(self, nums: List[int]) -> int:
        first, last, count = {}, {}, {}
        for i, x in enumerate(nums):
            first.setdefault(x, i)
            last[x] = i
            count[x] = count.get(x, 0) + 1
        # one block <=> the span from first to last occurrence holds only x
        return sum(1 for x in count if last[x] - first[x] + 1 == count[x])
