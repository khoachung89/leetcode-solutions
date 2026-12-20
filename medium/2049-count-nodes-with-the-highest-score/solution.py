from typing import List


class Solution:
    def countHighestScoreNodes(self, parents: List[int]) -> int:
        n = len(parents)
        children = [[] for _ in range(n)]
        for node in range(1, n):
            children[parents[node]].append(node)

        # BFS order from the root; reversed, every child comes before its parent
        order = [0]
        for node in order:
            order.extend(children[node])
        size = [1] * n
        for node in reversed(order):
            if node:
                size[parents[node]] += size[node]

        best, count = -1, 0
        for node in range(n):
            # removing the node leaves each child subtree and the rest of the tree
            score = 1
            for child in children[node]:
                score *= size[child]
            if n - size[node] > 0:
                score *= n - size[node]
            if score > best:
                best, count = score, 1
            elif score == best:
                count += 1
        return count
