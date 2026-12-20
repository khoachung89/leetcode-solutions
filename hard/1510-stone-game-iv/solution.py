class Solution:
    def winnerSquareGame(self, n: int) -> bool:
        # win[k]: the player to move with k stones left wins.
        win = [False] * (n + 1)
        for k in range(1, n + 1):
            j = 1
            while j * j <= k:
                if not win[k - j * j]:  # leave the opponent a losing pile
                    win[k] = True
                    break
                j += 1
        return win[n]
