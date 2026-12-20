from typing import List

BITS = 18  # values and node labels are below 2^18


class Solution:
    def maxGeneticDifference(self, parents: List[int], queries: List[List[int]]) -> List[int]:
        n = len(parents)
        children = [[] for _ in range(n)]
        root = -1
        for i, p in enumerate(parents):
            if p == -1:
                root = i
            else:
                children[p].append(i)
        by_node = [[] for _ in range(n)]
        for qi, (node, val) in enumerate(queries):
            by_node[node].append((val, qi))

        # binary trie in flat arrays: child links and pass-through counts
        nxt = [[0, 0]]
        cnt = [0]

        def update(x: int, d: int) -> None:
            cur = 0
            for b in range(BITS - 1, -1, -1):
                bit = (x >> b) & 1
                if nxt[cur][bit] == 0:
                    nxt[cur][bit] = len(nxt)
                    nxt.append([0, 0])
                    cnt.append(0)
                cur = nxt[cur][bit]
                cnt[cur] += d

        def best(x: int) -> int:
            cur, res = 0, 0
            for b in range(BITS - 1, -1, -1):
                bit = (x >> b) & 1
                want = nxt[cur][bit ^ 1]
                if want and cnt[want] > 0:
                    res |= 1 << b
                    cur = want
                else:
                    cur = nxt[cur][bit]
            return res

        ans = [0] * len(queries)
        stack = [(root, False)]
        while stack:
            node, leaving = stack.pop()
            if leaving:
                update(node, -1)
                continue
            update(node, 1)
            for val, qi in by_node[node]:
                ans[qi] = best(val)
            stack.append((node, True))
            for c in children[node]:
                stack.append((c, False))
        return ans
