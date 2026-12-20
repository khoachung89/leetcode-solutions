from typing import List


class Solution:
    def garbageCollection(self, garbage: List[str], travel: List[int]) -> int:
        total = 0
        last = {"M": 0, "P": 0, "G": 0}  # last house index holding each kind
        for i, house in enumerate(garbage):
            total += len(house)  # one minute per unit of garbage
            for kind in house:
                last[kind] = i
        # prefix[i] = minutes to drive from house 0 to house i
        prefix = [0] * len(garbage)
        for i, t in enumerate(travel):
            prefix[i + 1] = prefix[i] + t
        for i in last.values():
            total += prefix[i]
        return total
