from typing import List


class Solution:
    def minimumCost(self, source: str, target: str, original: List[str], changed: List[str], cost: List[int]) -> int:
        INF = float("inf")
        dist = [[0 if i == j else INF for j in range(26)] for i in range(26)]
        for a, b, c in zip(original, changed, cost):
            u, v = ord(a) - 97, ord(b) - 97
            if c < dist[u][v]:
                dist[u][v] = c
        for k in range(26):
            dk = dist[k]
            for i in range(26):
                dik = dist[i][k]
                if dik == INF:
                    continue
                di = dist[i]
                for j in range(26):
                    if dik + dk[j] < di[j]:
                        di[j] = dik + dk[j]
        total = 0
        for a, b in zip(source, target):
            d = dist[ord(a) - 97][ord(b) - 97]
            if d == INF:
                return -1
            total += d
        return total
