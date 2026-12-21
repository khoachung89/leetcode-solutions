from typing import List


class Solution:
    def weightedSum(self, parent: List[int], nums: List[int]) -> int:
        # BFS from the root gives every depth (a parent may have a larger label than its
        # child, so we cannot fill depths in index order). Then h = max depth and the
        # answer is sum(nums[i] * (h - depth[i] + 1)).
        n = len(parent)
        children = [[] for _ in range(n)]
        for i in range(1, n):
            children[parent[i]].append(i)
        depth = [0] * n
        depth[0] = 1
        order = [0]
        for u in order:  # the list grows while we walk it: a BFS queue
            for v in children[u]:
                depth[v] = depth[u] + 1
                order.append(v)
        h = max(depth)
        return sum(nums[i] * (h - depth[i] + 1) for i in range(n))
