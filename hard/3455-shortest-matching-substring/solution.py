from typing import List


class Solution:
    def shortestMatchingSubstring(self, s: str, p: str) -> int:
        a, b, c = p.split("*")
        n = len(s)

        def occurrences(t: str) -> List[int]:
            # Start indexes of t in s, found with the KMP prefix function.
            if not t:
                return list(range(n + 1))
            text = t + "#" + s
            pi = [0] * len(text)
            res = []
            for i in range(1, len(text)):
                k = pi[i - 1]
                while k and text[i] != text[k]:
                    k = pi[k - 1]
                if text[i] == text[k]:
                    k += 1
                pi[i] = k
                if k == len(t):
                    res.append(i - 2 * len(t))
            return res

        A, B, C = occurrences(a), occurrences(b), occurrences(c)
        best = -1
        ia = -1  # last usable index in A
        ic = 0   # first usable index in C
        for j in B:
            while ia + 1 < len(A) and A[ia + 1] + len(a) <= j:
                ia += 1
            while ic < len(C) and C[ic] < j + len(b):
                ic += 1
            if ia < 0 or ic == len(C):
                continue
            length = C[ic] + len(c) - A[ia]
            if best == -1 or length < best:
                best = length
        return best
