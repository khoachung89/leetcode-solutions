class Solution:
    def countVowels(self, word: str) -> int:
        n = len(word)
        total = 0
        for i, ch in enumerate(word):
            if ch in "aeiou":
                # substrings that contain index i: (i + 1) choices of start, (n - i) choices of end
                total += (i + 1) * (n - i)
        return total
