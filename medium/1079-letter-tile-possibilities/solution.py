class Solution:
    def numTilePossibilities(self, tiles: str) -> int:
        counts = [0] * 26
        for ch in tiles:
            counts[ord(ch) - 65] += 1

        def dfs() -> int:
            # Number of non-empty sequences that can still be appended.
            total = 0
            for c in range(26):
                if counts[c]:
                    counts[c] -= 1
                    total += 1 + dfs()  # the sequence ending here, plus all longer ones
                    counts[c] += 1
            return total

        return dfs()
