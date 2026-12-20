from typing import List


class Solution:
    def largestValsFromLabels(self, values: List[int], labels: List[int],
                              numWanted: int, useLimit: int) -> int:
        order = sorted(range(len(values)), key=lambda i: -values[i])
        used = {}  # label -> items taken with that label
        total = taken = 0
        for i in order:
            if taken == numWanted:
                break
            if used.get(labels[i], 0) < useLimit:  # skip labels that are full
                used[labels[i]] = used.get(labels[i], 0) + 1
                total += values[i]
                taken += 1
        return total
