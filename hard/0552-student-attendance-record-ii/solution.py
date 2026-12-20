class Solution:
    def checkRecord(self, n: int) -> int:
        MOD = 10**9 + 7
        # dp[a][l]: records so far with a absences in total and l trailing lates.
        dp = [[1, 0, 0], [0, 0, 0]]
        for _ in range(n):
            nxt = [[0, 0, 0], [0, 0, 0]]
            for a in range(2):
                for l in range(3):
                    cur = dp[a][l]
                    if not cur:
                        continue
                    nxt[a][0] = (nxt[a][0] + cur) % MOD  # append 'P'
                    if l < 2:
                        nxt[a][l + 1] = (nxt[a][l + 1] + cur) % MOD  # append 'L'
                    if a == 0:
                        nxt[1][0] = (nxt[1][0] + cur) % MOD  # append 'A'
            dp = nxt
        return sum(sum(row) for row in dp) % MOD
