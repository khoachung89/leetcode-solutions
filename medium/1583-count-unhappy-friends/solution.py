from typing import List


class Solution:
    def unhappyFriends(self, n: int, preferences: List[List[int]], pairs: List[List[int]]) -> int:
        # rank[x][y]: position of y in x's preference list (lower = preferred)
        rank = [[0] * n for _ in range(n)]
        for x in range(n):
            for pos, y in enumerate(preferences[x]):
                rank[x][y] = pos
        partner = [0] * n
        for a, b in pairs:
            partner[a] = b
            partner[b] = a

        unhappy = 0
        for x in range(n):
            y = partner[x]
            # Only friends x likes more than y can make x unhappy.
            for u in preferences[x][: rank[x][y]]:
                if rank[u][x] < rank[u][partner[u]]:
                    unhappy += 1
                    break
        return unhappy
