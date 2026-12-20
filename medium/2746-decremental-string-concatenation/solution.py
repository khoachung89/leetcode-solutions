from typing import List


class Solution:
    def minimizeConcatenatedLength(self, words: List[str]) -> int:
        INF = float("inf")
        # dp[a][b]: shortest length of the built string that starts with letter a and ends with letter b
        dp = [[INF] * 26 for _ in range(26)]
        w0 = words[0]
        dp[ord(w0[0]) - 97][ord(w0[-1]) - 97] = len(w0)
        for w in words[1:]:
            f, l, n = ord(w[0]) - 97, ord(w[-1]) - 97, len(w)
            nxt = [[INF] * 26 for _ in range(26)]
            for a in range(26):
                for b in range(26):
                    cur = dp[a][b]
                    if cur == INF:
                        continue
                    # current + w: starts with a, ends with l
                    v = cur + n - (1 if b == f else 0)
                    if v < nxt[a][l]:
                        nxt[a][l] = v
                    # w + current: starts with f, ends with b
                    v = cur + n - (1 if l == a else 0)
                    if v < nxt[f][b]:
                        nxt[f][b] = v
            dp = nxt
        return min(min(row) for row in dp)
