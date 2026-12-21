from typing import List


class Solution:
    def minMoves(self, balance: List[int]) -> int:
        n = len(balance)
        if sum(balance) < 0:
            return -1
        neg = next((i for i, b in enumerate(balance) if b < 0), -1)
        if neg < 0:
            return 0
        need = -balance[neg]
        moves = 0
        d = 1
        while need > 0:
            left, right = (neg - d) % n, (neg + d) % n
            avail = balance[right] + (balance[left] if left != right else 0)
            take = min(need, avail)
            moves += take * d  # each unit travels d steps
            need -= take
            d += 1
        return moves
