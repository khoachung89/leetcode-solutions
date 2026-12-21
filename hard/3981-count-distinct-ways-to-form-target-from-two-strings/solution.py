from typing import List

MOD = 10**9 + 7


class Solution:
    def interleaveCharacters(self, word1: str, word2: str, target: str) -> int:
        n1, n2, L = len(word1), len(word2), len(target)
        # F[p][q] = ways to finish target[i:] using word1 indices >= p and word2 indices >= q
        F = [[1] * (n2 + 1) for _ in range(n1 + 1)]  # i = L: nothing left to form
        for i in range(L - 1, -1, -1):
            ch = target[i]
            # A[p][q] = ways when target[i] comes from word1 at some index >= p
            A = [[0] * (n2 + 1) for _ in range(n1 + 2)]
            for p in range(n1 - 1, -1, -1):
                below, nxt, row = A[p + 1], F[p + 1], A[p]
                if word1[p] == ch:
                    for q in range(n2 + 1):
                        row[q] = (below[q] + nxt[q]) % MOD
                else:
                    row[:] = below
            G = [[0] * (n2 + 1) for _ in range(n1 + 1)]
            for p in range(n1 + 1):
                Fp, Ap, Gp = F[p], A[p], G[p]
                b = 0  # ways when target[i] comes from word2 at some index >= q
                Gp[n2] = Ap[n2]
                for q in range(n2 - 1, -1, -1):
                    if word2[q] == ch:
                        b = (b + Fp[q + 1]) % MOD
                    Gp[q] = (Ap[q] + b) % MOD
            F = G
        return (F[0][0] - self._single(word1, target) - self._single(word2, target)) % MOD

    @staticmethod
    def _single(word: str, target: str) -> int:
        # ways to pick target as a subsequence of word alone (classic distinct subsequences)
        L = len(target)
        dp = [1] + [0] * L
        for c in word:
            for j in range(L, 0, -1):
                if target[j - 1] == c:
                    dp[j] = (dp[j] + dp[j - 1]) % MOD
        return dp[L]
