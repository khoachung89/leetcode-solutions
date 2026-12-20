class Solution:
    def countOdds(self, low: int, high: int) -> int:
        # odd numbers in [0, x] number (x + 1) // 2; subtract those in [0, low - 1]
        return (high + 1) // 2 - low // 2
