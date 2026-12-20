class Solution:
    def minimumRecolors(self, blocks: str, k: int) -> int:
        # White blocks inside the current window of length k.
        whites = sum(1 for c in blocks[:k] if c == "W")
        best = whites
        for i in range(k, len(blocks)):
            whites += (blocks[i] == "W") - (blocks[i - k] == "W")
            best = min(best, whites)
        return best
