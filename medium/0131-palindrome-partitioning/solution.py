from typing import List


class Solution:
    def partition(self, s: str) -> List[List[str]]:
        n = len(s)
        # pal[i][j]: s[i..j] is a palindrome. Fill from the right so pal[i+1][j-1] is ready.
        pal = [[False] * n for _ in range(n)]
        for i in range(n - 1, -1, -1):
            for j in range(i, n):
                pal[i][j] = s[i] == s[j] and (j - i < 2 or pal[i + 1][j - 1])

        result, parts = [], []

        def cut(start: int) -> None:
            if start == n:
                result.append(parts[:])
                return
            for end in range(start, n):
                if pal[start][end]:  # take s[start..end] as the next piece
                    parts.append(s[start:end + 1])
                    cut(end + 1)
                    parts.pop()

        cut(0)
        return result
