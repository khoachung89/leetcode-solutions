MOD = 10**9 + 7


class Solution:
    def findGoodStrings(self, n: int, s1: str, s2: str, evil: str) -> int:
        m = len(evil)
        # KMP prefix function of evil.
        pi = [0] * m
        k = 0
        for i in range(1, m):
            while k > 0 and evil[i] != evil[k]:
                k = pi[k - 1]
            if evil[i] == evil[k]:
                k += 1
            pi[i] = k
        # nxt[j][c]: matched length of evil after reading letter c with j letters matched.
        nxt = [[0] * 26 for _ in range(m)]
        for j in range(m):
            for c in range(26):
                ch = chr(97 + c)
                k = j
                while k > 0 and evil[k] != ch:
                    k = pi[k - 1]
                nxt[j][c] = k + 1 if evil[k] == ch else 0

        # dp[j][tl][th]: ways to build the prefix so far with j letters of evil matched,
        # tl = still equal to s1's prefix, th = still equal to s2's prefix.
        dp = [[[0, 0], [0, 0]] for _ in range(m)]
        dp[0][1][1] = 1
        for i in range(n):
            lo_i, hi_i = ord(s1[i]) - 97, ord(s2[i]) - 97
            new = [[[0, 0], [0, 0]] for _ in range(m)]
            for j in range(m):
                for tl in (0, 1):
                    for th in (0, 1):
                        ways = dp[j][tl][th]
                        if ways == 0:
                            continue
                        lo = lo_i if tl else 0
                        hi = hi_i if th else 25
                        for c in range(lo, hi + 1):
                            nj = nxt[j][c]
                            if nj == m:
                                continue  # evil would appear
                            ntl = 1 if tl and c == lo else 0
                            nth = 1 if th and c == hi else 0
                            cell = new[nj][ntl]
                            cell[nth] = (cell[nth] + ways) % MOD
            dp = new
        return sum(dp[j][a][b] for j in range(m) for a in (0, 1) for b in (0, 1)) % MOD
