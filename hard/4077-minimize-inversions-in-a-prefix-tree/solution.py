from bisect import bisect_left
from typing import List


class Solution:
    def minInversions(self, words: List[str], target: List[int]) -> int:
        n = len(words)
        pos = [0] * n
        for p, idx in enumerate(target):
            pos[idx] = p

        # build the trie: children[node] maps letter index (0..9) -> child node
        children = [{}]
        mark = [-1]
        for i, w in enumerate(words):
            node = 0
            for ch in w:
                c = ord(ch) - 97
                nxt = children[node].get(c)
                if nxt is None:
                    nxt = len(children)
                    children[node][c] = nxt
                    children.append({})
                    mark.append(-1)
                node = nxt
            mark[node] = pos[i]

        total = 0

        def dfs(node: int) -> List[int]:
            """Return the sorted target positions of the subtree; add its best cost to total."""
            nonlocal total
            lists = [dfs(ch) for _, ch in sorted(children[node].items())]
            c = len(lists)
            if c >= 2:
                # w[i][j] = inversions created when block i is placed before block j
                w = [[0] * c for _ in range(c)]
                for i in range(c):
                    a = lists[i]
                    for j in range(i + 1, c):
                        b = lists[j]
                        # pairs (x in a, y in b) with x > y
                        cnt = 0
                        q = 0
                        for x in a:
                            while q < len(b) and b[q] < x:
                                q += 1
                            cnt += q
                        w[i][j] = cnt
                        w[j][i] = len(a) * len(b) - cnt
                # add[j][mask] = sum of w[i][j] for i in mask (built by low bit)
                full = 1 << c
                add = []
                for j in range(c):
                    arr = [0] * full
                    wj = [w[i][j] for i in range(c)]
                    for mask in range(1, full):
                        low = mask & -mask
                        arr[mask] = arr[mask ^ low] + wj[low.bit_length() - 1]
                    add.append(arr)
                INF = float("inf")
                dp = [INF] * full
                dp[0] = 0
                for mask in range(full):
                    cur = dp[mask]
                    if cur == INF:
                        continue
                    for j in range(c):
                        if not mask >> j & 1:
                            nm = mask | (1 << j)
                            v = cur + add[j][mask]
                            if v < dp[nm]:
                                dp[nm] = v
                total += dp[full - 1]
            if c == 0:
                merged = []
            elif c == 1:
                merged = lists[0]
            else:
                merged = sorted(x for lst in lists for x in lst)
            p = mark[node]
            if p >= 0:
                # the node's own word comes before its whole subtree
                k = bisect_left(merged, p)
                total += k
                merged.insert(k, p)
            return merged

        dfs(0)
        return total
