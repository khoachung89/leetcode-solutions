class Solution:
    def judgeCircle(self, moves: str) -> bool:
        # Back at the origin exactly when ups cancel downs and lefts cancel rights.
        return moves.count("U") == moves.count("D") and moves.count("L") == moves.count("R")
