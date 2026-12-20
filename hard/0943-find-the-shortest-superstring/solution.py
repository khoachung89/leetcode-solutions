from typing import List


class Solution:
    def shortestSuperstring(self, words: List[str]) -> str:
        # A word inside another word comes for free; drop it (and duplicates).
        words = [w for i, w in enumerate(words)
                 if not any(w in v and (w != v or j < i) for j, v in enumerate(words) if j != i)]
        n = len(words)

        def overlap(a: str, b: str) -> int:  # longest suffix of a that is a prefix of b
            for k in range(min(len(a), len(b)) - 1, 0, -1):
                if a.endswith(b[:k]):
                    return k
            return 0

        ov = [[overlap(a, b) for b in words] for a in words]
        # dp[mask][i]: most letters saved by overlaps over an order of the words in mask ending with i
        full = (1 << n) - 1
        dp = [[-1] * n for _ in range(1 << n)]
        parent = [[-1] * n for _ in range(1 << n)]
        for i in range(n):
            dp[1 << i][i] = 0
        for mask in range(1, full + 1):
            for i in range(n):
                if dp[mask][i] < 0:
                    continue
                for j in range(n):
                    if mask >> j & 1:
                        continue
                    nxt = mask | 1 << j
                    val = dp[mask][i] + ov[i][j]
                    if val > dp[nxt][j]:
                        dp[nxt][j] = val
                        parent[nxt][j] = i
        # walk the parents back from the best last word
        last = max(range(n), key=lambda i: dp[full][i])
        order, mask = [], full
        while last != -1:
            order.append(last)
            last, mask = parent[mask][last], mask ^ (1 << last)
        order.reverse()
        res = words[order[0]]
        for a, b in zip(order, order[1:]):
            res += words[b][ov[a][b]:]
        return res
