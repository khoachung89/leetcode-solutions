class Solution:
    def numDifferentIntegers(self, word: str) -> int:
        seen = set()
        i, n = 0, len(word)
        while i < n:
            if not word[i].isdigit():
                i += 1
                continue
            j = i
            while j < n and word[j].isdigit():
                j += 1
            while i < j - 1 and word[i] == "0":  # drop leading zeros, keep one digit
                i += 1
            seen.add(word[i:j])
            i = j
        return len(seen)
