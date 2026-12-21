from typing import List


class Solution:
    def getResults(self, queries: List[List[int]]) -> List[bool]:
        size = max(q[1] for q in queries) + 1
        is_obstacle = [False] * size
        is_obstacle[0] = True  # a virtual obstacle at 0: the block always starts there at the earliest
        for q in queries:
            if q[0] == 1:
                is_obstacle[q[1]] = True

        # Doubly linked list over the final obstacles, in increasing order.
        prv = [-1] * size
        nxt = [-1] * size
        last = 0
        for p in range(1, size):
            if is_obstacle[p]:
                prv[p], nxt[last] = last, p
                last = p

        # Max segment tree: at obstacle p the free gap that ends at p (p - previous obstacle).
        tree = [0] * (2 * size)

        def update(i: int, value: int) -> None:
            i += size
            tree[i] = value
            i >>= 1
            while i:
                tree[i] = max(tree[2 * i], tree[2 * i + 1])
                i >>= 1

        def query(lo: int, hi: int) -> int:  # max over [lo, hi]
            best = 0
            lo += size
            hi += size + 1
            while lo < hi:
                if lo & 1:
                    best = max(best, tree[lo])
                    lo += 1
                if hi & 1:
                    hi -= 1
                    best = max(best, tree[hi])
                lo >>= 1
                hi >>= 1
            return best

        for p in range(1, size):
            if is_obstacle[p]:
                tree[size + p] = p - prv[p]
        for i in range(size - 1, 0, -1):
            tree[i] = max(tree[2 * i], tree[2 * i + 1])

        # Union-find to the left: find(x) = largest active obstacle <= x.
        parent = [p if is_obstacle[p] else p - 1 for p in range(size)]

        def find(x: int) -> int:
            root = x
            while parent[root] != root:
                root = parent[root]
            while parent[x] != root:
                parent[x], x = root, parent[x]
            return root

        answers = []
        for q in reversed(queries):
            if q[0] == 1:
                p = q[1]  # undo this placement: merge the two gaps around p
                a, b = prv[p], nxt[p]
                update(p, 0)
                nxt[a] = b
                if b != -1:
                    prv[b] = a
                    update(b, b - a)
                parent[p] = p - 1
            else:
                x, sz = q[1], q[2]
                left = find(x)
                best = max(query(0, left), x - left)
                answers.append(best >= sz)
        answers.reverse()
        return answers
