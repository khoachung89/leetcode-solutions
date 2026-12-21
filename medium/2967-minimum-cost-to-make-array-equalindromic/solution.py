from typing import List


def _is_pal(x: int) -> bool:
    s = str(x)
    return s == s[::-1]


class Solution:
    def minimumCost(self, nums: List[int]) -> int:
        arr = sorted(nums)
        median = arr[len(arr) // 2]
        # nearest palindromes on both sides of the median (the gap is at most ~10^4)
        lo = median
        while not _is_pal(lo):
            lo -= 1
        hi = median
        while not _is_pal(hi):
            hi += 1

        def cost(y: int) -> int:
            return sum(abs(x - y) for x in arr)

        # the total distance is convex in y, so the best palindrome is lo or hi
        return min(cost(lo), cost(hi))
