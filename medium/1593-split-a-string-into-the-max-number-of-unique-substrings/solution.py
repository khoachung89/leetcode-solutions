class Solution:
    def maxUniqueSplit(self, s: str) -> int:
        n = len(s)
        used = set()
        best = 0

        def dfs(start: int, count: int) -> None:
            nonlocal best
            # even one piece per remaining character cannot beat best
            if count + (n - start) <= best:
                return
            if start == n:
                best = count
                return
            for end in range(start + 1, n + 1):
                piece = s[start:end]
                if piece not in used:
                    used.add(piece)
                    dfs(end, count + 1)
                    used.remove(piece)

        dfs(0, 0)
        return best
