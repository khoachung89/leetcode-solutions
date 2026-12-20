from typing import List


class Solution:
    def palindromePairs(self, words: List[str]) -> List[List[int]]:
        index = {w[::-1]: i for i, w in enumerate(words)}  # reversed word -> index

        def is_pal(s: str) -> bool:
            return s == s[::-1]

        res = []
        for i, w in enumerate(words):
            for cut in range(len(w) + 1):
                prefix, suffix = w[:cut], w[cut:]
                # words[j] + w is a palindrome when prefix is one and words[j] == reverse(suffix).
                if is_pal(prefix):
                    j = index.get(suffix)
                    if j is not None and j != i:
                        res.append([j, i])
                # w + words[j] is a palindrome when suffix is one and words[j] == reverse(prefix).
                # cut == len(w) is skipped: that pair is found from the other word at cut 0.
                if cut < len(w) and is_pal(suffix):
                    j = index.get(prefix)
                    if j is not None and j != i:
                        res.append([i, j])
        return res
