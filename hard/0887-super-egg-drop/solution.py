class Solution:
    def superEggDrop(self, k: int, n: int) -> int:
        # cover[j] = most floors we can fully resolve with j eggs and the moves made so far.
        cover = [0] * (k + 1)
        moves = 0
        while cover[k] < n:
            moves += 1
            # One more move: drop once; breaking leaves j-1 eggs below, surviving leaves j eggs above.
            for j in range(k, 0, -1):
                cover[j] = cover[j - 1] + cover[j] + 1
        return moves
