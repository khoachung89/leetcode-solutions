class Solution:
    def minMoves(self, target: int, maxDoubles: int) -> int:
        moves = 0
        # Work backwards from target to 1: halve when even (while doubles remain), else subtract 1.
        while target > 1 and maxDoubles > 0:
            if target % 2 == 1:
                target -= 1
            else:
                target //= 2
                maxDoubles -= 1
            moves += 1
        # No doubles left: only single decrements remain.
        return moves + (target - 1)
