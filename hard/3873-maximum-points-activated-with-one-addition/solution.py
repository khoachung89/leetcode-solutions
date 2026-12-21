from typing import List


class Solution:
    def maxActivated(self, points: List[List[int]]) -> int:
        # one union-find node per distinct x (a column) and per distinct y (a row);
        # a point joins its column with its row
        ids = {}

        def node(key) -> int:
            if key not in ids:
                ids[key] = len(ids)
                parent.append(len(parent))
            return ids[key]

        parent: List[int] = []

        def find(a: int) -> int:
            while parent[a] != a:
                parent[a] = parent[parent[a]]
                a = parent[a]
            return a

        for x, y in points:
            a, b = find(node(("x", x))), find(node(("y", y)))
            if a != b:
                parent[a] = b

        size = {}
        for x, _ in points:
            root = find(ids[("x", x)])
            size[root] = size.get(root, 0) + 1

        # the new point (x, y) lights the component of column x and the component of row y;
        # taking x from the largest component and y from the second largest is always free
        top = sorted(size.values(), reverse=True)[:2]
        return sum(top) + 1
