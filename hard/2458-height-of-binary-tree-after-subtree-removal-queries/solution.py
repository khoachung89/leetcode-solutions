from typing import List, Optional

from structures import TreeNode


class Solution:
    def treeQueries(self, root: Optional[TreeNode], queries: List[int]) -> List[int]:
        # Level-order walk: depth of every node, and an order in which children come after parents.
        order = []
        depth = {}
        queue = [(root, 0)]
        for node, d in queue:  # the list grows while we iterate, acting as a BFS queue
            order.append(node)
            depth[node.val] = d
            for child in (node.left, node.right):
                if child:
                    queue.append((child, d + 1))

        # Heights (in edges) bottom-up, by walking the order backwards.
        height = {}
        for node in reversed(order):
            h = -1
            for child in (node.left, node.right):
                if child:
                    h = max(h, height[child.val])
            height[node.val] = h + 1

        # For every depth: the two largest "depth + height" values and which node gives the largest.
        max_depth = max(depth.values())
        best1 = [-1] * (max_depth + 1)
        best1_node = [0] * (max_depth + 1)
        best2 = [-1] * (max_depth + 1)
        for node in order:
            d = depth[node.val]
            v = d + height[node.val]
            if v > best1[d]:
                best2[d] = best1[d]
                best1[d], best1_node[d] = v, node.val
            elif v > best2[d]:
                best2[d] = v

        ans = []
        for q in queries:
            d = depth[q]
            other = best2[d] if best1_node[d] == q else best1[d]
            ans.append(max(other, d - 1))  # with no other node on this level, the parent's level is the bottom
        return ans
