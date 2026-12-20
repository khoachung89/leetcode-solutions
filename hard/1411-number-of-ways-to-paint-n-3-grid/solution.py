class Solution:
    def numOfWays(self, n: int) -> int:
        MOD = 10**9 + 7
        # aba: rows whose two ends share a colour (6 of them); abc: three distinct colours (6).
        aba, abc = 6, 6
        for _ in range(n - 1):
            aba, abc = (3 * aba + 2 * abc) % MOD, (2 * aba + 2 * abc) % MOD
        return (aba + abc) % MOD
