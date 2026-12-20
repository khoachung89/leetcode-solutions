class Solution:
    def minFlips(self, target: str) -> int:
        flips = 0
        current = "0"  # what the suffix from here currently holds after the flips so far
        for c in target:
            if c != current:
                flips += 1
                current = c
        return flips
