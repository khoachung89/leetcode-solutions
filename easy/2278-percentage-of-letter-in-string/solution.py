class Solution:
    def percentageLetter(self, s: str, letter: str) -> int:
        hits = sum(1 for c in s if c == letter)
        return hits * 100 // len(s)  # integer division rounds down
