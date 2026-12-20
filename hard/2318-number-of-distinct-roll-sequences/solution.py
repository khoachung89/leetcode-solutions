from math import gcd

MOD = 1_000_000_007


class Solution:
    def distinctSequences(self, n: int) -> int:
        if n == 1:
            return 6
        # ok[a][b]: faces a and b (0-based) may stand next to each other
        ok = [[a != b and gcd(a + 1, b + 1) == 1 for b in range(6)] for a in range(6)]
        # dp[a][b] = sequences whose last two rolls are a, b
        dp = [[1 if ok[a][b] else 0 for b in range(6)] for a in range(6)]
        for _ in range(n - 2):
            nxt = [[0] * 6 for _ in range(6)]
            for a in range(6):
                for b in range(6):
                    cur = dp[a][b]
                    if cur == 0:
                        continue
                    for c in range(6):
                        # c must fit next to b and differ from the roll two steps back
                        if ok[b][c] and c != a:
                            nxt[b][c] = (nxt[b][c] + cur) % MOD
            dp = nxt
        return sum(sum(row) for row in dp) % MOD
