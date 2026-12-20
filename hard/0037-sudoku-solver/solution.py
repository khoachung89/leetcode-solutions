from typing import List

ALL = 0x3FE  # bits 1..9


class Solution:
    def solveSudoku(self, board: List[List[str]]) -> None:
        # bit d of rows[r] / cols[c] / boxes[b] is set when digit d is already used there
        rows, cols, boxes = [0] * 9, [0] * 9, [0] * 9
        empty = []
        for r in range(9):
            for c in range(9):
                if board[r][c] == ".":
                    empty.append((r, c))
                else:
                    bit = 1 << int(board[r][c])
                    rows[r] |= bit
                    cols[c] |= bit
                    boxes[r // 3 * 3 + c // 3] |= bit

        def candidates(r: int, c: int) -> int:
            return ALL & ~(rows[r] | cols[c] | boxes[r // 3 * 3 + c // 3])

        def fill(k: int) -> bool:
            if k == len(empty):
                return True
            # pick the empty cell with the fewest candidates and move it to position k
            best, best_count = k, 10
            for i in range(k, len(empty)):
                cnt = bin(candidates(*empty[i])).count("1")
                if cnt < best_count:
                    best, best_count = i, cnt
                    if cnt <= 1:
                        break
            if best_count == 0:
                return False  # dead end
            empty[k], empty[best] = empty[best], empty[k]
            r, c = empty[k]
            b = r // 3 * 3 + c // 3
            mask = candidates(r, c)
            while mask:
                bit = mask & -mask  # lowest candidate
                mask ^= bit
                rows[r] |= bit
                cols[c] |= bit
                boxes[b] |= bit
                board[r][c] = str(bit.bit_length() - 1)
                if fill(k + 1):
                    return True
                rows[r] ^= bit  # undo and try the next digit
                cols[c] ^= bit
                boxes[b] ^= bit
            board[r][c] = "."
            return False

        fill(0)
