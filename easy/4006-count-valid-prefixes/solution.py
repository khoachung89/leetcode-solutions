class Solution:
    def countValidPrefixes(self, s: str) -> int:
        # A binary string can be rearranged to alternate exactly when its counts of
        # '0' and '1' differ by at most 1.
        balance = 0  # zeros minus ones
        count = 0
        for ch in s:
            balance += 1 if ch == "0" else -1
            if abs(balance) <= 1:
                count += 1
        return count
