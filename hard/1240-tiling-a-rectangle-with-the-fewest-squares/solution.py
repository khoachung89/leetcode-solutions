class Solution:
    def tilingRectangle(self, n: int, m: int) -> int:
        if n > m:
            n, m = m, n  # n = height, m = width (fewer columns in the skyline)
        heights = [0] * m  # filled height of each column
        best = n * m  # all 1 x 1 squares

        def dfs(count: int) -> None:
            nonlocal best
            if count >= best:
                return
            low = min(heights)
            if low == n:
                best = count
                return
            start = heights.index(low)  # leftmost lowest column
            end = start
            while end < m and heights[end] == low:
                end += 1
            # biggest square that fits on this flat stretch and under the top
            size = min(end - start, n - low)
            for s in range(size, 0, -1):  # big squares first find good answers early
                for c in range(start, start + s):
                    heights[c] += s
                dfs(count + 1)
                for c in range(start, start + s):
                    heights[c] -= s

        dfs(0)
        return best
