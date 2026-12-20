from typing import List


class Solution:
    def findRestaurant(self, list1: List[str], list2: List[str]) -> List[str]:
        index1 = {s: i for i, s in enumerate(list1)}
        best, result = float("inf"), []
        for j, s in enumerate(list2):
            i = index1.get(s)
            if i is None:
                continue
            if i + j < best:  # strictly better: start a new answer list
                best, result = i + j, [s]
            elif i + j == best:  # a tie: keep both
                result.append(s)
        return result
