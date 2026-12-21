class Solution:
    def minimumChanges(self, s: str, k: int) -> int:
        n = len(s)
        # proper divisors of every length: d < L with L % d == 0
        divs = [[] for _ in range(n + 1)]
        for d in range(1, n + 1):
            for L in range(2 * d, n + 1, d):
                divs[L].append(d)
        INF = float("inf")
        # cost[i][j] = fewest changes to make s[i..j] a semi-palindrome
        cost = [[INF] * n for _ in range(n)]
        for i in range(n):
            for j in range(i + 1, n):
                L = j - i + 1
                best = INF
                for d in divs[L]:
                    m = L // d  # length of each residue class
                    c = 0
                    for r in range(d):
                        for t in range(m // 2):
                            if s[i + r + t * d] != s[i + r + (m - 1 - t) * d]:
                                c += 1
                    if c < best:
                        best = c
                cost[i][j] = best
        # dp[p][j] = fewest changes to cut s[:j] into p semi-palindromes
        dp = [[INF] * (n + 1) for _ in range(k + 1)]
        dp[0][0] = 0
        for p in range(1, k + 1):
            for j in range(2 * p, n + 1):
                best = INF
                for i in range(2 * (p - 1), j - 1):
                    if dp[p - 1][i] + cost[i][j - 1] < best:
                        best = dp[p - 1][i] + cost[i][j - 1]
                dp[p][j] = best
        return dp[k][n]
