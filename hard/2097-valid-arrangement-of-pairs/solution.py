from collections import defaultdict
from typing import List


class Solution:
    def validArrangement(self, pairs: List[List[int]]) -> List[List[int]]:
        adj = defaultdict(list)
        balance = defaultdict(int)  # out-degree minus in-degree
        for a, b in pairs:
            adj[a].append(b)
            balance[a] += 1
            balance[b] -= 1
        # an Euler path starts at the node with one more edge out than in, if there is one
        start = pairs[0][0]
        for node, d in balance.items():
            if d == 1:
                start = node
                break
        # Hierholzer: walk unused edges; a node with none left goes to the path (reversed)
        stack, path = [start], []
        while stack:
            u = stack[-1]
            if adj[u]:
                stack.append(adj[u].pop())
            else:
                path.append(stack.pop())
        path.reverse()
        return [[path[i], path[i + 1]] for i in range(len(path) - 1)]
