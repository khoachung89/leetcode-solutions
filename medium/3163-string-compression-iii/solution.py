class Solution:
    def compressedString(self, word: str) -> str:
        parts = []
        i, n = 0, len(word)
        while i < n:
            j = i
            # take the run of word[i], but never more than 9 characters
            while j < n and j - i < 9 and word[j] == word[i]:
                j += 1
            parts.append(f"{j - i}{word[i]}")
            i = j
        return "".join(parts)
