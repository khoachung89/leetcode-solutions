class Solution:
    def minimumMoves(self, s: str) -> int:
        moves = 0
        i = 0
        while i < len(s):
            if s[i] == "X":
                moves += 1  # one move starting here clears s[i..i+2]
                i += 3
            else:
                i += 1
        return moves
