class Solution:
    def countSubstrings(self, s: str, t: str) -> int:
        n, m = len(s), len(t)
        # left[i][j]: length of the common run ending just before s[i] and t[j]
        left = [[0] * (m + 1) for _ in range(n + 1)]
        for i in range(1, n + 1):
            for j in range(1, m + 1):
                if s[i - 1] == t[j - 1]:
                    left[i][j] = left[i - 1][j - 1] + 1
        # right[i][j]: length of the common run starting at s[i] and t[j]
        right = [[0] * (m + 1) for _ in range(n + 1)]
        for i in range(n - 1, -1, -1):
            for j in range(m - 1, -1, -1):
                if s[i] == t[j]:
                    right[i][j] = right[i + 1][j + 1] + 1
        total = 0
        for i in range(n):
            for j in range(m):
                if s[i] != t[j]:
                    # the single mismatch sits at (i, j); extend left and right independently
                    total += (left[i][j] + 1) * (right[i + 1][j + 1] + 1)
        return total
