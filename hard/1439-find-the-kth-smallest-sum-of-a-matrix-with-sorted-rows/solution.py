from typing import List


class Solution:
    def kthSmallest(self, mat: List[List[int]], k: int) -> int:
        # sums = the k smallest sums of one pick per row, over the rows merged so far.
        # Only those k can contribute to the k smallest sums after adding another row:
        # any other partial sum already has k smaller ones, each of which extends with
        # the same element to a smaller full sum.
        sums = [0]
        for row in mat:
            sums = sorted(s + x for s in sums for x in row)[:k]
        return sums[k - 1]
