from typing import List


class Solution:
    def edgeScore(self, edges: List[int]) -> int:
        score = [0] * len(edges)
        for i, target in enumerate(edges):
            score[target] += i
        best = 0
        for v in range(1, len(edges)):
            if score[v] > score[best]:  # strict: ties keep the smaller index
                best = v
        return best
