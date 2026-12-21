class Solution:
    def furthestDistanceFromOrigin(self, moves: str) -> int:
        left = moves.count("L")
        right = moves.count("R")
        free = len(moves) - left - right
        # Send every '_' in the direction that is already winning.
        return abs(left - right) + free
