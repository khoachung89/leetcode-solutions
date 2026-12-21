from typing import List


class Solution:
    def kthSmallest(self, par: List[int], vals: List[int], queries: List[List[int]]) -> List[int]:
        n = len(par)
        children = [[] for _ in range(n)]
        for v in range(1, n):
            children[par[v]].append(v)

        # path XOR from the root, Euler order (tin/tout) and subtree sizes, all iteratively
        xr = [0] * n
        xr[0] = vals[0]
        order = []
        stack = [0]
        while stack:
            u = stack.pop()
            order.append(u)
            for c in children[u]:
                xr[c] = xr[u] ^ vals[c]
                stack.append(c)
        tin = [0] * n
        for i, u in enumerate(order):
            tin[u] = i
        size = [1] * n
        for u in reversed(order):
            if u:
                size[par[u]] += size[u]
        heavy = [-1] * n
        for u in range(n):
            best = 0
            for c in children[u]:
                if size[c] > best:
                    best, heavy[u] = size[c], c

        # compress the XOR values; a Fenwick tree marks which values are present
        values = sorted(set(xr))
        idx = {v: i + 1 for i, v in enumerate(values)}
        m = len(values)
        comp = [idx[x] for x in xr]
        bit = [0] * (m + 1)
        cnt = [0] * (m + 1)
        top = 1 << m.bit_length()

        def bit_add(i: int, d: int) -> None:
            while i <= m:
                bit[i] += d
                i += i & -i

        def add(node: int) -> None:
            c = comp[node]
            cnt[c] += 1
            if cnt[c] == 1:
                bit_add(c, 1)

        def remove(node: int) -> None:
            c = comp[node]
            cnt[c] -= 1
            if cnt[c] == 0:
                bit_add(c, -1)

        def kth(k: int) -> int:
            pos, step = 0, top
            while step:
                nxt = pos + step
                if nxt <= m and bit[nxt] < k:
                    pos = nxt
                    k -= bit[nxt]
                step >>= 1
            return values[pos] if pos < m else -1

        at = [[] for _ in range(n)]
        for qi, (u, k) in enumerate(queries):
            at[u].append((qi, k))
        ans = [-1] * len(queries)

        # small-to-large (sack): light children are solved and cleared first,
        # the heavy child keeps its values, then the light subtrees are added back
        stack = [(0, True, False)]
        while stack:
            u, keep, done = stack.pop()
            if not done:
                stack.append((u, keep, True))
                if heavy[u] != -1:
                    stack.append((heavy[u], True, False))
                for c in children[u]:
                    if c != heavy[u]:
                        stack.append((c, False, False))
                continue
            for c in children[u]:
                if c != heavy[u]:
                    for i in range(tin[c], tin[c] + size[c]):
                        add(order[i])
            add(u)
            for qi, k in at[u]:
                ans[qi] = kth(k)
            if not keep:
                for i in range(tin[u], tin[u] + size[u]):
                    remove(order[i])
        return ans
