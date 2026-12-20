from collections import defaultdict
from typing import List


class Solution:
    def restoreArray(self, adjacentPairs: List[List[int]]) -> List[int]:
        graph = defaultdict(list)  # value -> its neighbours in the array (one or two)
        for a, b in adjacentPairs:
            graph[a].append(b)
            graph[b].append(a)
        # an end of the array has only one neighbour
        start = next(v for v, nb in graph.items() if len(nb) == 1)
        result = [start]
        prev = None
        cur = start
        for _ in range(len(adjacentPairs)):
            # step to the neighbour we did not come from
            nxt = graph[cur][0] if graph[cur][0] != prev else graph[cur][1]
            result.append(nxt)
            prev, cur = cur, nxt
        return result
