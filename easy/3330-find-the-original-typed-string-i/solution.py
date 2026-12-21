class Solution:
    def possibleStringCount(self, word: str) -> int:
        # Either nothing was over-typed, or one extra press sits at some position
        # that repeats the letter before it.
        return 1 + sum(1 for i in range(1, len(word)) if word[i] == word[i - 1])
