class Solution:
    def findTheWinner(self, n: int, k: int) -> int:
        # Josephus recurrence: winner of i players (0-based) = (winner of i-1 + k) mod i.
        w = 0
        for i in range(2, n + 1):
            w = (w + k) % i
        return w + 1
