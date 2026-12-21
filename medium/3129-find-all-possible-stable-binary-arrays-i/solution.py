class Solution:
    def numberOfStableArrays(self, zero: int, one: int, limit: int) -> int:
        MOD = 10**9 + 7
        # end0[i][j] / end1[i][j]: valid arrays with i zeros and j ones ending in 0 / 1
        end0 = [[0] * (one + 1) for _ in range(zero + 1)]
        end1 = [[0] * (one + 1) for _ in range(zero + 1)]
        for i in range(1, min(zero, limit) + 1):
            end0[i][0] = 1
        for j in range(1, min(one, limit) + 1):
            end1[0][j] = 1
        for i in range(1, zero + 1):
            for j in range(1, one + 1):
                # append a 0, then drop the arrays whose last limit + 1 items are all zeros
                v = end0[i - 1][j] + end1[i - 1][j]
                if i - limit - 1 >= 0:
                    v -= end1[i - limit - 1][j]
                end0[i][j] = v % MOD
                v = end0[i][j - 1] + end1[i][j - 1]
                if j - limit - 1 >= 0:
                    v -= end0[i][j - limit - 1]
                end1[i][j] = v % MOD
        return (end0[zero][one] + end1[zero][one]) % MOD
