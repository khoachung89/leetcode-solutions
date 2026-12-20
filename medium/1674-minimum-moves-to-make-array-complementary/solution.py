from typing import List


class Solution:
    def minMoves(self, nums: List[int], limit: int) -> int:
        n = len(nums)
        # diff over the target pair sum s in 2..2*limit; prefix sums give the
        # number of moves all pairs need for each s.
        diff = [0] * (2 * limit + 2)
        for i in range(n // 2):
            a, b = nums[i], nums[n - 1 - i]
            lo, hi = min(a, b), max(a, b)
            diff[2] += 2            # by default a pair needs 2 moves
            diff[lo + 1] -= 1       # from lo + 1 one move is enough
            diff[a + b] -= 1        # exactly a + b needs no move
            diff[a + b + 1] += 1
            diff[hi + limit + 1] += 1  # past hi + limit two moves again
        best = n
        moves = 0
        for s in range(2, 2 * limit + 1):
            moves += diff[s]
            best = min(best, moves)
        return best
