class Solution:
    def maxDistance(self, moves: str) -> int:
        # Fixed moves give a net vector; every '_' can always push one unit further away.
        vertical = abs(moves.count("U") - moves.count("D"))
        horizontal = abs(moves.count("L") - moves.count("R"))
        return vertical + horizontal + moves.count("_")
