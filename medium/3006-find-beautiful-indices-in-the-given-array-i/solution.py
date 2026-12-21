from typing import List


class Solution:
    def beautifulIndices(self, s: str, a: str, b: str, k: int) -> List[int]:
        def occurrences(text: str, pat: str) -> List[int]:
            # KMP: start indexes of pat in text, in increasing order
            fail = [0] * len(pat)
            j = 0
            for i in range(1, len(pat)):
                while j and pat[i] != pat[j]:
                    j = fail[j - 1]
                if pat[i] == pat[j]:
                    j += 1
                fail[i] = j
            res, j = [], 0
            for i, ch in enumerate(text):
                while j and ch != pat[j]:
                    j = fail[j - 1]
                if ch == pat[j]:
                    j += 1
                if j == len(pat):
                    res.append(i - len(pat) + 1)
                    j = fail[j - 1]
            return res

        A, B = occurrences(s, a), occurrences(s, b)
        res, p = [], 0
        for i in A:
            # skip b-matches too far to the left of i; they are too far for later i as well
            while p < len(B) and B[p] < i - k:
                p += 1
            if p < len(B) and B[p] <= i + k:
                res.append(i)
        return res
