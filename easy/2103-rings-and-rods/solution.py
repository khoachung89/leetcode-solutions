class Solution:
    def countPoints(self, rings: str) -> int:
        bit = {"R": 1, "G": 2, "B": 4}
        masks = [0] * 10  # colours seen on each rod, one bit per colour
        for i in range(0, len(rings), 2):
            masks[ord(rings[i + 1]) - 48] |= bit[rings[i]]
        return sum(1 for m in masks if m == 7)
