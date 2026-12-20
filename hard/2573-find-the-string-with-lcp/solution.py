from typing import List


class Solution:
    def findTheString(self, lcp: List[List[int]]) -> str:
        n = len(lcp)
        word = [""] * n
        letter = 0
        # Greedy: the first unassigned position gets the smallest unused letter, and every
        # later position j with lcp[i][j] > 0 must share that letter.
        for i in range(n):
            if word[i]:
                continue
            if letter == 26:
                return ""
            c = chr(ord("a") + letter)
            letter += 1
            for j in range(i, n):
                if lcp[i][j] > 0:
                    word[j] = c
        # Verify: rebuild the LCP table of `word` from the bottom-right corner and compare.
        for i in range(n - 1, -1, -1):
            for j in range(n - 1, -1, -1):
                if word[i] != word[j]:
                    expected = 0
                elif i == n - 1 or j == n - 1:
                    expected = 1
                else:
                    expected = lcp[i + 1][j + 1] + 1
                if lcp[i][j] != expected:
                    return ""
        return "".join(word)
