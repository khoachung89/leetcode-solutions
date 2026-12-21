class Solution:
    def nthSmallest(self, n: int, k: int) -> int:
        # C[i][j] = binomial(i, j) for i <= 50
        C = [[0] * 51 for _ in range(51)]
        for i in range(51):
            C[i][0] = 1
            for j in range(1, i + 1):
                C[i][j] = C[i - 1][j - 1] + C[i - 1][j]

        ans = 0
        for p in range(49, -1, -1):
            if k == 0:
                break
            below = C[p][k]  # numbers that keep bit p at 0 and put all k ones below it
            if n > below:
                ans |= 1 << p
                n -= below
                k -= 1
        return ans
