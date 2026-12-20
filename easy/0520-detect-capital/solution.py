class Solution:
    def detectCapitalUse(self, word: str) -> bool:
        caps = sum(1 for ch in word if ch.isupper())
        # All capitals, no capitals, or exactly one capital that is the first letter.
        return caps == len(word) or caps == 0 or (caps == 1 and word[0].isupper())
