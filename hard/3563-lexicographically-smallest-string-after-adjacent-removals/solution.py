class Solution:
    def lexicographicallySmallestString(self, s: str) -> str:
        n = len(s)

        def adjacent(a: str, b: str) -> bool:
            d = abs(ord(a) - ord(b))
            return d == 1 or d == 25

        # gone[i][j]: s[i..j] can be removed completely (only even lengths qualify).
        # gone[i][i-1] stands for the empty range and is True.
        gone = [[False] * (n + 1) for _ in range(n + 1)]
        for i in range(n + 1):
            for j in range(i):
                gone[i][j] = True
        for length in range(2, n + 1, 2):
            for i in range(n - length + 1):
                j = i + length - 1
                # s[i] is removed together with some s[k]; the inside goes first, the rest on its own.
                for k in range(i + 1, j + 1, 2):
                    if adjacent(s[i], s[k]) and gone[i + 1][k - 1] and gone[k + 1][j]:
                        gone[i][j] = True
                        break

        # best[i]: smallest string reachable from the suffix s[i:].
        best = [""] * (n + 1)
        for i in range(n - 1, -1, -1):
            cand = s[i] + best[i + 1]
            for j in range(i + 1, n, 2):
                if gone[i][j] and best[j + 1] < cand:
                    cand = best[j + 1]
            best[i] = cand
        return best[0]
