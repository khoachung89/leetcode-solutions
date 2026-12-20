class Solution:
    def longestBeautifulSubstring(self, word: str) -> int:
        best = 0
        length = distinct = 1  # current non-decreasing run and how many vowel kinds it has
        for i in range(1, len(word)):
            if word[i] >= word[i - 1]:
                length += 1
                if word[i] > word[i - 1]:
                    distinct += 1
            else:
                length = distinct = 1
            if distinct == 5:
                best = max(best, length)
        return best
