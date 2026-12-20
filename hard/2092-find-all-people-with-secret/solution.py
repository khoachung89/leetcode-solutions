from typing import List


class Solution:
    def findAllPeople(self, n: int, meetings: List[List[int]], firstPerson: int) -> List[int]:
        parent = list(range(n))

        def find(x: int) -> int:
            root = x
            while parent[root] != root:
                root = parent[root]
            while parent[x] != root:  # path compression
                parent[x], x = root, parent[x]
            return root

        def union(a: int, b: int) -> None:
            ra, rb = find(a), find(b)
            if ra == rb:
                return
            # Keep person 0's root as the root, so "knows the secret" is find(x) == find(0).
            if rb == find(0):
                ra, rb = rb, ra
            parent[rb] = ra

        union(0, firstPerson)
        meetings.sort(key=lambda m: m[2])
        i = 0
        while i < len(meetings):
            j = i
            while j < len(meetings) and meetings[j][2] == meetings[i][2]:
                j += 1
            group = meetings[i:j]
            for x, y, _ in group:
                union(x, y)
            # People who met at this time but did not reach the secret forget these links.
            root0 = find(0)
            for x, y, _ in group:
                if find(x) != root0:
                    parent[x] = x
                if find(y) != root0:
                    parent[y] = y
            i = j
        root0 = find(0)
        return [p for p in range(n) if find(p) == root0]
