from collections import deque
from typing import List


class Solution:
    def minimumCost(self, target: str, words: List[str], costs: List[int]) -> int:
        INF = float("inf")
        # Aho-Corasick automaton over the words.
        goto = [[-1] * 26]
        cost = [INF]  # cheapest word ending at this node (INF if none)
        depth = [0]
        for w, c in zip(words, costs):
            u = 0
            for ch in w:
                x = ord(ch) - 97
                if goto[u][x] < 0:
                    goto[u][x] = len(goto)
                    goto.append([-1] * 26)
                    cost.append(INF)
                    depth.append(depth[u] + 1)
                u = goto[u][x]
            if c < cost[u]:
                cost[u] = c
        m = len(goto)
        fail = [0] * m
        out = [0] * m  # nearest proper suffix node that ends a word (0 = none)
        q = deque()
        for x in range(26):
            v = goto[0][x]
            if v < 0:
                goto[0][x] = 0
            else:
                q.append(v)
        while q:
            u = q.popleft()
            f = fail[u]
            out[u] = f if cost[f] < INF else out[f]
            for x in range(26):
                v = goto[u][x]
                if v < 0:
                    goto[u][x] = goto[f][x]
                else:
                    fail[v] = goto[f][x]
                    q.append(v)

        # dp[i] = cheapest way to build target[:i]
        n = len(target)
        dp = [INF] * (n + 1)
        dp[0] = 0
        state = 0
        for i in range(1, n + 1):
            state = goto[state][ord(target[i - 1]) - 97]
            v = state if cost[state] < INF else out[state]
            best = INF
            while v:  # every word that ends at position i, one per distinct length
                cand = dp[i - depth[v]] + cost[v]
                if cand < best:
                    best = cand
                v = out[v]
            dp[i] = best
        return dp[n] if dp[n] < INF else -1
