class Solution:
    def knightProbability(self, n: int, k: int, row: int, column: int) -> float:
        moves = ((1, 2), (2, 1), (2, -1), (1, -2), (-1, -2), (-2, -1), (-2, 1), (-1, 2))
        # prob[r][c]: chance that the knight is on (r, c) after the moves made so far
        prob = [[0.0] * n for _ in range(n)]
        prob[row][column] = 1.0
        for _ in range(k):
            nxt = [[0.0] * n for _ in range(n)]
            for r in range(n):
                for c in range(n):
                    p = prob[r][c]
                    if p == 0.0:
                        continue
                    share = p / 8  # each of the 8 moves is equally likely
                    for dr, dc in moves:
                        nr, nc = r + dr, c + dc
                        if 0 <= nr < n and 0 <= nc < n:
                            nxt[nr][nc] += share  # moves off the board are simply lost
            prob = nxt
        return sum(map(sum, prob))
