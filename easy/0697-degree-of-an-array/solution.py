from typing import List


class Solution:
    def findShortestSubArray(self, nums: List[int]) -> int:
        first = {}  # value -> first index
        count = {}  # value -> occurrences so far
        degree = 0
        best = 0
        for i, x in enumerate(nums):
            first.setdefault(x, i)
            count[x] = count.get(x, 0) + 1
            span = i - first[x] + 1  # shortest subarray holding every copy of x seen so far
            if count[x] > degree or (count[x] == degree and span < best):
                degree = count[x]
                best = span
        return best
