from typing import List


class Solution:
    def findChampion(self, n: int, edges: List[List[int]]) -> int:
        # A team is beaten by someone exactly when it has an incoming edge.
        beaten = [False] * n
        for _, v in edges:
            beaten[v] = True
        unbeaten = [i for i in range(n) if not beaten[i]]
        # The champion is unique only if exactly one team is unbeaten.
        return unbeaten[0] if len(unbeaten) == 1 else -1
