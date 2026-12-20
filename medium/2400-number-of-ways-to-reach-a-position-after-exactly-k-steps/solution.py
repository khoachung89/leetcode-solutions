class Solution:
    def numberOfWays(self, startPos: int, endPos: int, k: int) -> int:
        MOD = 10**9 + 7
        d = abs(endPos - startPos)
        if d > k or (k - d) % 2:
            return 0
        right = (k + d) // 2  # steps taken toward endPos
        # Pascal's triangle row k, built in place: row[j] = C(i, j)
        row = [0] * (right + 1)
        row[0] = 1
        for i in range(1, k + 1):
            for j in range(min(i, right), 0, -1):
                row[j] = (row[j] + row[j - 1]) % MOD
        return row[right]
