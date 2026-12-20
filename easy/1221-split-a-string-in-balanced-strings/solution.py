class Solution:
    def balancedStringSplit(self, s: str) -> int:
        balance = 0  # count of 'R' minus count of 'L' in the current piece
        pieces = 0
        for ch in s:
            balance += 1 if ch == "R" else -1
            if balance == 0:
                pieces += 1
        return pieces
