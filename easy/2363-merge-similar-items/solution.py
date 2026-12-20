from typing import List


class Solution:
    def mergeSimilarItems(self, items1: List[List[int]], items2: List[List[int]]) -> List[List[int]]:
        weight = [0] * 1001  # values are in 1..1000
        for value, w in items1:
            weight[value] += w
        for value, w in items2:
            weight[value] += w
        return [[v, weight[v]] for v in range(1, 1001) if weight[v] > 0]
