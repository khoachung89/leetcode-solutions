from typing import List


class Solution:
    def componentValue(self, nums: List[int], edges: List[List[int]]) -> int:
        n = len(nums)
        adj = [[] for _ in range(n)]
        for a, b in edges:
            adj[a].append(b)
            adj[b].append(a)
        # One iterative DFS order from node 0 (children appear after parents).
        parent = [-1] * n
        order = [0]
        seen = [False] * n
        seen[0] = True
        for u in order:
            for v in adj[u]:
                if not seen[v]:
                    seen[v] = True
                    parent[v] = u
                    order.append(v)
        total = sum(nums)

        def can_split(target: int) -> bool:
            # Leftover sum of each subtree after cutting off finished components.
            rest = nums[:]
            for u in reversed(order):
                if rest[u] > target:
                    return False
                if rest[u] == target:
                    rest[u] = 0  # cut the edge above u
                if parent[u] >= 0:
                    rest[parent[u]] += rest[u]
            return rest[0] == 0

        # Try the most components first; k components need total % k == 0.
        for k in range(n, 0, -1):
            if total % k == 0 and can_split(total // k):
                return k - 1
        return 0
