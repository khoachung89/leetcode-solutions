class Solution:
    def checkAlmostEquivalent(self, word1: str, word2: str) -> bool:
        diff = [0] * 26  # count in word1 minus count in word2, per letter
        for ch in word1:
            diff[ord(ch) - 97] += 1
        for ch in word2:
            diff[ord(ch) - 97] -= 1
        return all(abs(d) <= 3 for d in diff)
