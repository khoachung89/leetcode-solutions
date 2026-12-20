class Solution:
    def closeStrings(self, word1: str, word2: str) -> bool:
        if len(word1) != len(word2):
            return False
        c1 = [0] * 26
        c2 = [0] * 26
        for ch in word1:
            c1[ord(ch) - 97] += 1
        for ch in word2:
            c2[ord(ch) - 97] += 1
        # Same set of letters present
        for i in range(26):
            if (c1[i] == 0) != (c2[i] == 0):
                return False
        # Same multiset of frequencies
        return sorted(c1) == sorted(c2)
