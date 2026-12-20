class Solution:
    def uniquePaths(self, m: int, n: int) -> int:
        # row[c] = number of paths to column c of the current row.
        row = [1] * n  # the top row: only one way (keep going right)
        for _ in range(1, m):
            for c in range(1, n):
                row[c] += row[c - 1]  # from above (old row[c]) + from the left
        return row[-1]
