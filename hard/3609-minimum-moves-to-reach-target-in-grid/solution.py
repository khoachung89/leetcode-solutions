class Solution:
    def minMoves(self, sx: int, sy: int, tx: int, ty: int) -> int:
        # Walk backwards from the target: the last move is (almost always) forced.
        moves = 0
        while True:
            if tx == sx and ty == sy:
                return moves
            if tx < sx or ty < sy:
                return -1  # coordinates never shrink going forward
            if tx == ty:
                # (t, t) comes from (0, t) or (t, 0); only a start with a zero
                # coordinate can use either
                if tx == 0:
                    return -1
                if sx == 0:
                    tx = 0
                elif sy == 0:
                    ty = 0
                else:
                    return -1
            elif tx > ty:
                if tx >= 2 * ty:
                    # x was the larger coordinate, so it doubled
                    if tx % 2:
                        return -1
                    tx //= 2
                else:
                    # y was the larger coordinate, so ty was added to x
                    tx -= ty
            else:
                if ty >= 2 * tx:
                    if ty % 2:
                        return -1
                    ty //= 2
                else:
                    ty -= tx
            moves += 1
