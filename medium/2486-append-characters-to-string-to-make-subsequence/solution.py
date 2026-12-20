class Solution:
    def appendCharacters(self, s: str, t: str) -> int:
        # Greedily match the longest prefix of t that is a subsequence of s.
        j = 0
        for c in s:
            if j < len(t) and c == t[j]:
                j += 1
        return len(t) - j  # the unmatched tail must be appended
