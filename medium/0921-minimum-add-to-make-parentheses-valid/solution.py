class Solution:
    def minAddToMakeValid(self, s: str) -> int:
        open_count = 0  # '(' still waiting for a match
        added = 0       # '(' we had to insert for unmatched ')'
        for ch in s:
            if ch == "(":
                open_count += 1
            elif open_count > 0:
                open_count -= 1
            else:
                added += 1
        return added + open_count
