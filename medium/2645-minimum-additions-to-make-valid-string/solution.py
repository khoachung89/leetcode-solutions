class Solution:
    def addMinimum(self, word: str) -> int:
        # A new "abc" block must start whenever the letters stop strictly increasing.
        blocks = 1
        for i in range(1, len(word)):
            if word[i] <= word[i - 1]:
                blocks += 1
        return 3 * blocks - len(word)
