class Solution:
    def minimumWhiteTiles(self, floor: str, numCarpets: int, carpetLen: int) -> int:
        n = len(floor)
        if numCarpets * carpetLen >= n:
            return 0
        # prev[i]: fewest visible white tiles in floor[:i] using j - 1 carpets.
        prev = [0] * (n + 1)
        for i in range(1, n + 1):
            prev[i] = prev[i - 1] + (floor[i - 1] == "1")
        for _ in range(numCarpets):
            cur = [0] * (n + 1)
            for i in range(1, n + 1):
                skip = cur[i - 1] + (floor[i - 1] == "1")  # tile i-1 left uncovered
                cover = prev[max(0, i - carpetLen)]  # a carpet ends at tile i-1
                cur[i] = min(skip, cover)
            prev = cur
        return prev[n]
