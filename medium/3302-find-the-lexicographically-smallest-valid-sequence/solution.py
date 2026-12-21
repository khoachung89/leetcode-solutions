from typing import List


class Solution:
    def validSequence(self, word1: str, word2: str) -> List[int]:
        n, m = len(word1), len(word2)
        # suf[i] = length of the longest suffix of word2 that is a
        # subsequence of word1[i:] (greedy matching from the right)
        suf = [0] * (n + 1)
        j = m - 1
        for i in range(n - 1, -1, -1):
            if j >= 0 and word1[i] == word2[j]:
                j -= 1
            suf[i] = m - 1 - j

        result = []
        used = False  # has the one allowed mismatch been spent?
        j = 0
        for i in range(n):
            if j == m:
                break
            if word1[i] == word2[j]:
                result.append(i)
                j += 1
            elif not used and suf[i + 1] >= m - j - 1:
                # change word1[i]; the rest of word2 still fits after i
                result.append(i)
                used = True
                j += 1
        return result if j == m else []
