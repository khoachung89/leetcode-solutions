from collections import defaultdict
from typing import List


class Solution:
    def getDistances(self, arr: List[int]) -> List[int]:
        groups = defaultdict(list)  # value -> indices in increasing order
        for i, v in enumerate(arr):
            groups[v].append(i)

        result = [0] * len(arr)
        for idx in groups.values():
            total = sum(idx)
            before = 0  # sum of the indices to the left of the current one
            cnt = len(idx)
            for k, i in enumerate(idx):
                after = total - before - i
                # k indices on the left, (cnt - k - 1) on the right
                result[i] = (i * k - before) + (after - i * (cnt - k - 1))
                before += i
        return result
