from typing import List


class Solution:
    def processQueries(self, queries: List[int], m: int) -> List[int]:
        n = len(queries)
        size = n + m
        tree = [0] * (size + 1)  # Fenwick tree over slots 1..n+m

        def add(i: int, delta: int) -> None:
            while i <= size:
                tree[i] += delta
                i += i & -i

        def prefix(i: int) -> int:
            s = 0
            while i > 0:
                s += tree[i]
                i -= i & -i
            return s

        # Slots 1..n stay free for values moved to the front; value v starts at slot n + v.
        pos = [0] * (m + 1)
        for v in range(1, m + 1):
            pos[v] = n + v
            add(pos[v], 1)

        result = []
        front = n
        for q in queries:
            result.append(prefix(pos[q]) - 1)  # occupied slots before q
            add(pos[q], -1)
            pos[q] = front
            add(front, 1)
            front -= 1
        return result
