from typing import List


class Solution:
    def minimumCost(self, source: str, target: str, original: List[str], changed: List[str], cost: List[int]) -> int:
        INF = float("inf")
        # Trie over every rule string; a terminal node carries the string's id.
        children = [{}]
        node_id = [-1]
        count = 0

        def insert(word: str) -> int:
            nonlocal count
            node = 0
            for ch in word:
                nxt = children[node].get(ch)
                if nxt is None:
                    nxt = len(children)
                    children[node][ch] = nxt
                    children.append({})
                    node_id.append(-1)
                node = nxt
            if node_id[node] < 0:
                node_id[node] = count
                count += 1
            return node_id[node]

        edges = [(insert(a), insert(b), c) for a, b, c in zip(original, changed, cost)]
        dist = [[INF] * count for _ in range(count)]
        for i in range(count):
            dist[i][i] = 0
        for u, v, c in edges:
            if c < dist[u][v]:
                dist[u][v] = c
        for k in range(count):
            dk = dist[k]
            for i in range(count):
                dik = dist[i][k]
                if dik < INF:
                    dist[i] = [a if a <= dik + b else dik + b for a, b in zip(dist[i], dk)]

        n = len(source)
        dp = [INF] * (n + 1)
        dp[0] = 0
        for i in range(n):
            base = dp[i]
            if base == INF:
                continue
            if source[i] == target[i] and base < dp[i + 1]:
                dp[i + 1] = base
            p = q = 0
            for j in range(i, n):
                p = children[p].get(source[j])
                q = children[q].get(target[j])
                if p is None or q is None:
                    break
                u, v = node_id[p], node_id[q]
                if u >= 0 and v >= 0 and base + dist[u][v] < dp[j + 1]:
                    dp[j + 1] = base + dist[u][v]
        return dp[n] if dp[n] < INF else -1
