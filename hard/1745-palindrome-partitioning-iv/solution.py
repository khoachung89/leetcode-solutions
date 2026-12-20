class Solution:
    def checkPartitioning(self, s: str) -> bool:
        n = len(s)
        # pal[i][j]: s[i..j] is a palindrome; fill rows bottom-up so pal[i+1][j-1] is ready
        pal = [[False] * n for _ in range(n)]
        for i in range(n - 1, -1, -1):
            row, nxt = pal[i], pal[i + 1] if i + 1 < n else None
            for j in range(i, n):
                if s[i] == s[j] and (j - i < 2 or nxt[j - 1]):
                    row[j] = True
        # first part s[0..i-1], middle s[i..j], last s[j+1..n-1]; all non-empty
        for i in range(1, n - 1):
            if not pal[0][i - 1]:
                continue
            for j in range(i, n - 1):
                if pal[i][j] and pal[j + 1][n - 1]:
                    return True
        return False
