from typing import List

ORTHOGONAL = [(1, 0), (-1, 0), (0, 1), (0, -1)]
DIAGONAL = [(1, 1), (1, -1), (-1, 1), (-1, -1)]
DIRECTIONS = {"rook": ORTHOGONAL, "bishop": DIAGONAL, "queen": ORTHOGONAL + DIAGONAL}
STEPS = 7  # no move on an 8 x 8 board lasts longer than 7 seconds


class Solution:
    def countCombinations(self, pieces: List[str], positions: List[List[int]]) -> int:
        def moves_of(piece: str, r: int, c: int) -> List[List[int]]:
            # Each move is the square occupied at seconds 1..7 (the piece rests once it arrives).
            moves = [[r * 8 + c] * STEPS]  # staying put
            for dr, dc in DIRECTIONS[piece]:
                dist = 1
                while 0 <= r + dr * dist < 8 and 0 <= c + dc * dist < 8:
                    path = []
                    for t in range(1, STEPS + 1):
                        step = min(t, dist)
                        path.append((r + dr * step) * 8 + (c + dc * step))
                    moves.append(path)
                    dist += 1
            return moves

        options = [moves_of(p, r - 1, c - 1) for p, (r, c) in zip(pieces, positions)]
        chosen: List[List[int]] = []

        def clash(a: List[int], b: List[int]) -> bool:
            return any(x == y for x, y in zip(a, b))

        def count(i: int) -> int:
            if i == len(options):
                return 1
            total = 0
            for move in options[i]:
                if all(not clash(move, other) for other in chosen):
                    chosen.append(move)
                    total += count(i + 1)
                    chosen.pop()
            return total

        return count(0)
